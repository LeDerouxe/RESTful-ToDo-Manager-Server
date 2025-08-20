import { SlackNotifier, EmailNotifier } from "../utils/notifiers.js";
class SlackAdapter {
  constructor() {
    this.slack = new SlackNotifier();
  }

  notify(message) {
    this.slack.send("high-priority", "System", message);
  }
}

class EmailAdapter {
  constructor() {
    this.email = new EmailNotifier();
  }

  notify(message) {this.email.dispatch("admin@example.com", "High Priority Todo", message);}
}

class NotificationService {
  constructor(adapters = []) {
    this.adapters = adapters;
  }

  addAdapter(adapter) {
    this.adapters.push(adapter);
  }

  notifyAll(message) {
    this.adapters.forEach((adapter) => adapter.notify(message));
  }
}

export { SlackAdapter, EmailAdapter, NotificationService };
