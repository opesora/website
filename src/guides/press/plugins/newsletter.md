# Newsletter

See [Newsletter](../guide/newsletter.md) for installation, sign-up and sending a first issue. Press stores the subscriber list in the site database. To use Brevo, supply an API key and an address verified there.

Administrators can use **Newsletter** in the admin menu. To let someone else use it, give a custom role the `plugin.newsletter.manage` capability.

## Subscribers

Press sends one confirmation per request and deletes unconfirmed addresses after three days. Sign-up works without JavaScript.

**Add subscriber** sends the same confirmation. **Import CSV** adds people without asking them again, so use it only for people who already agreed. It accepts one address per line, or an export with an email column. People who unsubscribed from your site stay unsubscribed, and rows marked as unsubscribed by the other service are left out.

Every newsletter has an unsubscribe link, and mail apps can show their own unsubscribe button. Both keep working while the plugin is off.

Privacy requests under **Tools → Privacy** include a subscriber's record. Erasing or deleting a subscriber also forgets that they unsubscribed, so a later import can add them again.

## Write and send

An issue can include up to ten published posts. Sending fixes the text and recipients. Drafts, members-only posts and password-protected posts are left out.

Press sends in the background, so you can close the page. **Pause** stops after the message that is on its way.

| Delivery | Meaning |
|---|---|
| Sent | The mail service accepted the message. It can still bounce later. |
| Waiting | Not sent yet |
| Refused | The mail service refused this address |
| Unknown | The connection or the server stopped at the moment of sending. Press does not send it again, so nobody receives it twice. |
| Unsubscribed meanwhile | The person left before their message was sent |

If the mail service is busy or does not answer, Press tries again later and shows the reason. It pauses the newsletter when the sign-in or the sender address is refused, or when five addresses in a row are refused.

## Restoring a backup

A backup holds the list as it was that day. After a restore:

- People who unsubscribed later are subscribed again. Before you restore, export the subscribers, and afterwards delete those who had left.
- A newsletter that was being sent is paused, because some people may already have it.

## Limits

- Press does not process bounces and does not count opens or clicks. Brevo can add its own open tracking.
- Many mail servers limit messages per hour or day. Ask your provider before you send to a large list.
- Brevo is used through its interface for single messages, which its documentation describes for non-promotional email. Check with Brevo that your newsletter is allowed. Sending was tested with a stand-in, not with a Brevo account, and it is not confirmed that Brevo passes on the header behind the unsubscribe button in mail apps. The link in the text does not depend on it.
- A static export cannot process sign-ups.
