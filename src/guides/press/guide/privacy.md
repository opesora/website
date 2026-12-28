# Privacy

Readers can find your policy, decide whether to allow statistics and confirm a request for their data. You can prepare a copy for them or act on a separate request to erase it.

## 1. Set the policy

1. [Publish a page](write-a-post.md) explaining what you collect, what you use it for, how long you keep it and how to reach you. Give it a recognisable title like “Our privacy policy”.
2. Select **Back to pages**. Under **Settings**, open **Privacy**. Choose the published page in **Privacy policy page**.
3. Leave **Ask visitors before loading statistics and marketing scripts** on and select **Save settings**. Refresh to check the choice.

![The published policy selected with the consent switch on](images/privacy-settings.png)

## 2. Check the question

This example uses the [Google plugin](sharing.md) with Analytics enabled. The question covers scripts supplied by plugins. Code pasted into **Appearance** runs separately.

1. Open the home page in a fresh private window. Look for **Cookies on this site** and the policy link.
2. Select **Decline**. Refresh. The site should remember your answer.
3. Open **Cookie settings**, choose **Accept**, then reopen the settings and decline again. Visitors can change their minds.

![The policy link and both choices on a phone](images/consent.png)

## 3. Prepare an export

[Test mail delivery](problems.md#mail-does-not-arrive) first. Privacy requests need a working mail server. For practice, use a disposable reader account with an inbox you control.

1. Under **Tools**, select **Privacy**. Enter the reader’s **Email address**. For **Request type**, choose **Export personal data** and select **Send confirmation email**.
2. The reader follows the link in that email and selects **Confirm privacy request**. Wait for confirmation before proceeding.
3. In the admin, select **Refresh requests**. Check the address and select **Export and download**.
4. Check the downloaded JSON file for the expected account. Keep it private and use a secure way to deliver it to the requester. Press makes the completed export available for seven days.

## 4. Handle an erasure

1. Only proceed for a confirmed erasure request. For a rehearsal use the disposable account. Erasing a real reader’s data has lasting consequences.
2. Start a new request for the address. Choose **Erase personal data** and select **Send confirmation email**. The reader must confirm this new request separately.
3. Select **Refresh requests**. Check the address and request again before choosing **Run erase**. Look for the erased status. The previous export link disappears. Handle any copies already downloaded separately.

Next, [make and restore backups](backups.md).
