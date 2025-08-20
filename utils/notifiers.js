// Incompatible Library 1
class SlackNotifier {
  send(channel, author, message) {
    console.log(`[SLACK] Posting to #${channel}: "${message}" by ${author}.`);
  }
}

// Incompatible Library 2
class EmailNotifier {
  dispatch(recipient, subject, body) {
    console.log(`[EMAIL] Sending to ${recipient} with subject "${subject}": ${body}`);
  }
}

export { SlackNotifier, EmailNotifier };
