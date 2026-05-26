export interface VisualPanel {
  type: 'calendar' | 'document' | 'code' | 'travel';
  title: string;
  data: any;
}

export interface Message {
  id: string;
  sender: 'user' | 'copilot' | 'system';
  text: string;
  timestamp: string;
  actions?: string[];
  visualPanel?: VisualPanel;
  pinned?: boolean;
}

export interface AdTemplate {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  emoji: string;
  userPrompt: string;
  copilotReply: string;
  actions: string[];
  visualPanel: VisualPanel;
}
