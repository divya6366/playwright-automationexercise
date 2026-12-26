export class ContactUsPage
{
 constructor(page)
 {
    this.page = page;
    this.nameInput = page.getByTestId('name');
    this.emailInput = page.getByTestId('email');
    this.subject = page.getByTestId('subject');
    this.msgBox = page.getByTestId('message');
    this.uploadFile = page.locator('input[name = "upload_file"]');
    this.submitBtn = page.getByTestId('submit-button');
    this.successMsg = page.locator('.status.alert.alert-success');
 }

 async goto()
 {
    await this.page.goto('/contact_us');
 }

 async submitForm(contactData)
 {
    await this.nameInput.fill(contactData.name);
    await this.emailInput.fill(contactData.email);
    await this.subject.fill(contactData.subject);
    await this.msgBox.fill(contactData.message);
    await this.uploadFile.setInputFiles(contactData.filePath);
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.submitBtn.click();


 }
}