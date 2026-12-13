# Reviewer Flows

Persona: the person reading what an agent produced and sending feedback to its session.

## Flow: Send a review to the agent

Goal: get the comments written on a bundle in front of the agent, the way the user prefers.

### Main success scenario

1. The user presses Submit review and the session receives the review as one message.
   [redline.submit]
2. The user would rather edit the review first, so they open the send menu.
   [redline.send-menu]
3. The user inserts the review into the prompt box and adjusts the wording.
   [redline.insert]
4. The user is told which comments the agent resolved.

### Extensions

- **2a.** The user wants the text outside the session:
  1. The user copies the review to the clipboard and the session receives nothing.
     [redline.copy]

[redline.copy]: ../specs/redline/send.md#requirement-copy-to-clipboard-redlinecopy
[redline.insert]: ../specs/redline/send.md#requirement-insert-into-prompt-box-redlineinsert
[redline.send-menu]: ../specs/redline/send.md#requirement-send-menu-redlinesend-menu
[redline.submit]: ../specs/redline/index.md#requirement-submit-message-redlinesubmit
