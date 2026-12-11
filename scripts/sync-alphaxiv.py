"""Build the public reading list from the designated alphaXiv folder."""
import json
import os
from pathlib import Path
import re
import sys
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from xml.etree import ElementTree

MCP = "https://api.alphaxiv.org/mcp/v1"
ROOT_FOLDER = "01a25c9b-a00a-782d-91fd-8e1e3cfc7d0b"
ARXIV_ID = re.compile(r"(?:\d{4}\.\d{4,5}|[a-z][a-z.-]*/\d{7})(?:v\d+)?")
ATOM = {"a": "http://www.w3.org/2005/Atom"}
USER_AGENT = "ross-mr.github.io paper sync (https://github.com/ross-mr/ross-mr.github.io)"


def open_service(request, service):
    try:
        return urlopen(request, timeout=30)
    except HTTPError as error:
        error.close()
        raise RuntimeError(f"{service} returned HTTP {error.code}") from error
    except URLError as error:
        raise RuntimeError(f"Could not connect to {service}") from error


def read_library(key):
    request = Request(MCP, data=json.dumps({
        "jsonrpc": "2.0", "id": 1, "method": "tools/call",
        "params": {"name": "list_library", "arguments": {"include_papers": True}},
    }).encode(), headers={
        "Authorization": f"Bearer {key}",
        "Accept": "application/json, text/event-stream",
        "Content-Type": "application/json",
        "MCP-Protocol-Version": "2025-11-25",
        "User-Agent": USER_AGENT,
    })
    with open_service(request, "alphaXiv library API") as response:
        if response.headers.get_content_type() == "text/event-stream":
            data = []
            for raw_line in response:
                line = raw_line.decode().rstrip("\r\n")
                if line.startswith("data:"):
                    data.append(line[5:].lstrip())
                elif not line and data:
                    message = json.loads("\n".join(data))
                    if message.get("id") == 1:
                        break
                    data.clear()
            else:
                raise ValueError("alphaXiv returned no response to the library request")
        else:
            message = json.load(response)
    result = message.get("result") or {}
    if result.get("isError") or "error" in message:
        raise ValueError("alphaXiv rejected the library request")
    data = result.get("structuredContent") or json.loads(
        next(block["text"] for block in result.get("content", []) if block["type"] == "text")
    )
    return data["folders"]


def select_papers(folders):
    if not any(folder["folder_id"] == ROOT_FOLDER for folder in folders):
        raise ValueError("PhD website folder is missing from this alphaXiv account")
    papers = {}
    pending = [(ROOT_FOLDER, ())]
    visited = set()
    while pending:
        folder_id, path = pending.pop()
        if folder_id in visited:
            continue
        visited.add(folder_id)
        folder = next(folder for folder in folders if folder["folder_id"] == folder_id)
        if folder.get("papers_truncated"):
            raise ValueError("A website folder exceeds alphaXiv's 50-paper limit")
        for paper in folder["papers"]:
            arxiv = paper["universal_paper_id"]
            if paper["type"] != "public" or not ARXIV_ID.fullmatch(arxiv):
                continue
            entry = papers.setdefault(arxiv, {
                "arxiv": arxiv, "title": paper["title"],
                "year": int(paper["publication_date"][:4]), "topics": [],
            })
            entry["topics"].append(" / ".join(path) or "General")
        pending.extend(
            (child["folder_id"], (*path, child["name"]))
            for child in folders if child.get("parent_id") == folder_id
        )
    for paper in papers.values():
        paper["topics"] = sorted(set(paper["topics"]))
    return papers


def load_previews(papers):
    ids = list(papers)
    for offset in range(0, len(ids), 50):
        if offset:
            time.sleep(3)
        batch = ids[offset:offset + 50]
        query = urlencode({"id_list": ",".join(batch), "max_results": len(batch)})
        request = Request("https://export.arxiv.org/api/query?" + query, headers={
            "User-Agent": USER_AGENT,
        })
        with open_service(request, "arXiv abstract API") as response:
            feed = ElementTree.parse(response)
        for entry in feed.findall("a:entry", ATOM):
            identifier = entry.findtext("a:id", "", ATOM).split("/abs/")[-1]
            unversioned = re.sub(r"v\d+$", "", identifier)
            for arxiv in {identifier, unversioned}.intersection(batch):
                abstract = " ".join(entry.findtext("a:summary", "", ATOM).split())
                authors = ", ".join(
                    author.text for author in entry.findall("a:author/a:name", ATOM) if author.text
                )
                if abstract:
                    papers[arxiv]["abstract"] = abstract
                if authors:
                    papers[arxiv]["authors"] = authors


def main():
    key = os.environ.get("ALPHAXIV_API_KEY", "").strip()
    if not key:
        raise ValueError("Set ALPHAXIV_API_KEY before running the sync")
    papers = select_papers(read_library(key))
    target = Path(__file__).resolve().parents[1] / "src/data/alphaxiv-papers.json"
    if target.exists():
        for saved in json.loads(target.read_text(encoding="utf-8")):
            if saved["arxiv"] in papers:
                for field in ("abstract", "authors"):
                    if saved.get(field):
                        papers[saved["arxiv"]][field] = saved[field]
    try:
        load_previews(papers)
    except (RuntimeError, ElementTree.ParseError, OSError) as error:
        print(f"::warning::Could not refresh arXiv previews: {error}. Publishing the synced paper list.")
    temporary = target.with_suffix(".tmp")
    temporary.write_text(json.dumps(list(papers.values()), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temporary.replace(target)
    print(f"Synced {len(papers)} public papers.")
    preview_count = sum(bool(paper.get("abstract")) for paper in papers.values())
    print(f"Abstract previews available for {preview_count} of {len(papers)} papers.")


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        sys.exit(f"alphaXiv sync failed ({type(error).__name__}): {error}")
