# Building a ZIP Extension for Chrome

To build a ZIP extension for Chrome, follow these steps:

1. **Prepare Your Extension Files**:
    - Ensure all your extension files (HTML, CSS, JavaScript, images, etc.) are in a single directory.
    - Make sure you have a `manifest.json` file in the root of this directory.

2. **Validate Your Extension**:
    - Open Chrome and go to `chrome://extensions/`.
    - Enable "Developer mode" by toggling the switch in the top right corner.
    - Click on "Load unpacked" and select your extension directory to test it.

3. **Create the ZIP File**:
    - Navigate to the directory containing your extension files.
    - Select all the files and folders within this directory.
    - Compress them into a ZIP file. Ensure the `manifest.json` is at the root of the ZIP file.

    On macOS or Linux, you can use the terminal:
    ```sh
    cd /path/to/your/extension
    zip -r extension.zip *
    ```

    On Windows, you can use File Explorer:
    - Select all the files and folders.
    - Right-click and choose "Send to" > "Compressed (zipped) folder".

4. **Upload to Chrome Web Store**:
    - Go to the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/developer/dashboard).
    - Click on "Add a new item" and upload your ZIP file.
    - Follow the prompts to publish your extension.

5. **Testing**:
    - After uploading, you can install the extension from the Chrome Web Store to ensure it works as expected.

By following these steps, you can successfully build and package your Chrome extension as a ZIP file ready for distribution.
