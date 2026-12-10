const spanishTopics: Record<string, string> = {
  'Continual learning': 'Aprendizaje continuo',
  'World models': 'Modelos del mundo',
  'Robot planning': 'Planificación robótica',
  'Memory': 'Memoria',
  'Robot memory & cognition': 'Memoria y cognición robótica',
  'Neurosymbolic AI': 'IA neurosimbólica',
  'General': 'General',
};

export function topicLabel(topic: string, spanish: boolean) {
  return spanish ? topic.split(' / ').map((part) => spanishTopics[part] ?? part).join(' / ') : topic;
}
