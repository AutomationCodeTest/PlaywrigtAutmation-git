import { Given, Then } from '@cucumber/cucumber';
import { Browser, chromium, expect, firefox, Page, webkit } from 'playwright/test';

//reading data from json file 

import {TestData1,TestData2,TestData3} from '../Files/TestData.json'
let browser: Browser, page: Page


Given('I launch the browser', async function () {

    console.log('I launch the browser')

    // to launch the browser

    browser = await chromium.launch({

        headless: false,

        args: ['--start-maximized']
    })

    const context = await browser.newContext({ viewport: null })

    page = await context.newPage()

});

// Given('I launch the firefox browser', async function () {

//     console.log('I launch the firefox browser')

//     // to launch the browser

//     browser = await firefox.launch({

//         headless: false,

//         args: ['--start-maximized']
//     })

//     const context = await browser.newContext({ viewport: null })

//     page = await context.newPage()

// });

// Given('I launch the webkit browser', async function () {

//     console.log('I launch the webkit browser')

//     // to launch the browser

//     browser = await webkit.launch({

//         headless: false,

//         args: ['--start-maximized']
//     })

//     const context = await browser.newContext({ viewport: null })

//     page = await context.newPage()

// });
// Given('I launch the headless browser', async function () {

//     console.log('I launch the headless browser')

//     // to launch the browser

//     browser = await chromium.launch({

//         headless: true,

//         args: ['--start-maximized']
//     })

//     const context = await browser.newContext({ viewport: null })

//     page = await context.newPage()

// });

 
Then('I launch the facebook', async function () {

    await page.goto("https://www.facebook.com/")
});


Then('I close the browser', async function () {

    await page.close()
});

Then('I launch the test automation practice', async function () {

   await page.goto("https://testautomationpractice.blogspot.com/")
});

Then('I Verify playwright Locators', async function () {

    //Await page.getByPlaceholder(attribute value of the placeholder attribute).methods()

    console.log("====================getByPlaceholder====================")

    await page.getByPlaceholder("Enter Name").fill("Quality")

//fill() enter text to the textbox 
    await page.getByPlaceholder("Enter EMail").fill("test@gmail.com")

    //type() will append text in the textbox

    await page.getByPlaceholder("Enter EMail").type("test1@gmail.com")

    console.log("=============getByText===================================")

    await page.getByText("START").click() //button text 
    await page.getByText("STOP").click()
    await page.getByText("New Tab").click()
  //  await page.bringToFront()

    console.log("====================getbyRole================")

    await page.getByRole('button',{name:'start'}).click()

    await page.getByRole('checkbox',{name:'sunday'}).scrollIntoViewIfNeeded()

    await page.getByRole('checkbox',{name:'sunday'}).click()

    //scrollIntoViewIfNeeded ()-used toscroll to the respective webelement 

    await page.getByPlaceholder("Enter Name").scrollIntoViewIfNeeded()



    //reload refreshes the page 
   // await page.reload()
   
});

//2 scenario
Then('I launch the parabank', async function () {

    await page.goto("https://parabank.parasoft.com/parabank/index.html")
});

Then('I Verify playwright Locators1', async function () {


    console.log("====================getByAlttext====================")
    //alt attribute name

    await page.getByAltText("ParaBank").click()

    //Title attribute name
    await page.getByTitle("ParaBank").click()

    //label---check whether textbox contains label tag

    await page.goto("https://login.salesforce.com/")

    console.log("==================getByLabel===================")

    //label attribute should have and use label text

    await page.getByLabel("Username").fill("bhavani")

    await page.getByLabel("Password").fill("welcome123")

    //we can use getByTestID await page.getByTestId if attribute is test-id="value"

});

Then('I Verify xpath and css selectors', async function () {

    console.log("=================xpaths=============")

   // console.log("====================bsolute-xpath===============")

    //await page.locator("/html/body/div[4]/div[2]/div[2]/div[2]/div[2]/div[2]/div[2]/div/div[4]/div[1]/div/div/div[1]/div[1]/div/div/div/div/div[2]/div[1]/input[1]").fill("test")

    //absolute will start from /html -the root element and it contains digits
    //will not work in real time 

    console.log("=================relatve xpath================")
    //will starts from respective elemet 
    //stars with //
    //await page.locator('relativexpath').methods()
    //xpath
    await page.locator("//input[@id='name']").fill("bhavani")

    //# id is the css selector

    await page.locator("#email").fill("bhavani@gmail.com")
  //. means class in css selector 
    await page.locator(".wikipedia-search-input").fill("playwright")
    await page.getByText("New Tab").click()
    await page.bringToFront()

});

Then('I Verify xpath methods', async function () {

    console.log("=================xpath methods===============")

    console.log("============conatains method=========")

    await page.locator("//input[contains(@id,'female')]").click() //using contains
    //using * with contains

    await page.locator("//*[contains(@id,'textarea')]").fill("Bangalore")

    console.log("=======================starts-with==================")

    await page.locator("//textarea[starts-with(@id,'textarea')]").fill("guntur") //overrides 

    //using * along starts-with 

    await page.locator("//*[starts-with(@id,'tuesday')]").click()

    console.log("================text ()======================")

    var text1= await page.locator("//h2[text()='Alerts & Popups']").innerText()

    console.log("first way of text method" ,text1)
    
    var text2= await page.locator("//*[text()='Dynamic Button']").innerHTML()

    console.log("second way of text method" ,text2)

    //console.log("using contains with text()")

    var ct= await page.locator("//h2[contains(text(),'Tabs')]").innerText()

    console.log("using contains with text()",ct)

    //console.log("using starts-with text()")

    var starts=await page.locator("//h2[starts-with(text(),'Alerts & Popups')]").innerHTML( )

    console.log("using starts with text()",starts)

    //using And 

    console.log("====================using And ===================")

    await page.locator("//input[@id='name' and @type='text']").fill("bhavani")

    console.log("================using contains with and================")

    await page.locator("//*[@id='email' and contains(@type,'text')]").fill("bhavani@gmail.com")

    console.log("==============Or=======================")

    //or will return list of web elements


    var orlist=await page.locator("//input[@id='name' or @type='text']").all() //13

    console.log("weblements count:" ,orlist.length) //1

});

Then('I Verify xpath axes', async function (){

    console.log("===============parent axex=============")

    var parentcount=await page.locator("//input[@id='name']//parent::div").all()

    console.log("parent element count",parentcount.length) //parent will return 1 element

    var ancestorelements=await page.locator("//input[@id='name']//ancestor::div").all()

    console.log("ancestor eements count:",ancestorelements.length) //20
    //preceding: every div tag before input tag will be displayed

    var preceeding=await page.locator("//input[@id='name']//preceding::div").all()
    console.log("preceding elements count:",preceeding.length) //94

    console.log("=============child axes===========================")

    var childelements=await page.locator("//div[@class='form-group']//child::input[@type='text']").all()

    console.log("child elements:",childelements.length) //3
    //if you want to enter value into one child element

    await page.locator("//div[@class='form-group']//child::input[@type='text']").first().fill("bhavani")
//following-parent childs,their sibling childs,everything

var following=await page.locator("//div[@class='form-group']//following::input[@type='text']").all()
console.log("following elements:",following.length)
    
//following sibling
await page.locator("//input[@id='field1']//following-sibling::input").fill("welcome")

});

Then('I Verify playwright methods part1', async function (){

//reload

await page.reload()
//getByText()

//await page.getByText('New Tab').click() //text of the newtab element
//go to the previous page

//await page.bringToFront()
//css seector
await page.locator("//input[@id='Wikipedia1_wikipedia-search-input']").fill("welcome")
//fill or type methods
await page.getByPlaceholder("Enter Name").fill("bhavani")
//to get more than one element
//all()
//var elements=await page.locator("//input[@type='text']").all() //13
//console.log("more than one elements using all():",elements.length)
console.log("===================get title method=============")
//1st way 
console.log(await page.title()) //Automation Testing Practice
//2nd way 
var pagetitle= await page.title() //Automation Testing Practice
console.log("page title:",pagetitle)

console.log("=============get the url===================")
//1st way 

console.log(await page.url())
//2nd way 
var pageurl= await page.url()
console.log("page url:",pageurl)

console.log("==============scroll to page===================")

await page.locator("//input[@id='field1']").scrollIntoViewIfNeeded()
//clear the text
await page.locator("//input[@id='field1']").clear()

console.log("============read text of a webelement==============")
//innertext,InnerHtml()

var mytext=await page.locator("//h2[text()='Alerts & Popups']").innerText()

console.log("inner text of the webelement:",mytext)
//using contains
var innerhtmltext=await page.locator("//h2[contains(text(),'Alerts & Popups')]").innerHTML()

console.log("innerhtml text  of the webelement:",innerhtmltext)

//console.log("====read texts of more than one element using allinnertexts()=============")

// var allelementstexts=await page.locator("//*[@class='title']").allInnerTexts()

// //console.log("read texts  of all elements:",allelementstexts)

// console.log("no.of webelements:" ,allelementstexts.length) //17

// for(var i=0;i<allelementstexts.length;i++)
// {
//     console.log(allelementstexts[i])
// }

//2nd way 
console.log("==============using alltextcontents============")

var allelementstexts1=await page.locator("//*[@class='title']").allTextContents()

for(var j=0;j<allelementstexts1.length;j++)
{
    console.log(allelementstexts1[j])
}

console.log("==============right click =============")

//await page.getByText("START").click({button:'right'})
await page.getByText("Simple Alert").click({button:'right'})

});


Then('I Verify playwright methods part2', async function (){

    console.log("==================ismethods=================")

    //hidden 
    
let days= await page.locator("#monday").isHidden() //false

console.log("status of day",days)

if(days==false)
{

    await page.locator("#monday").click() //clicking on monday   

}

//isVisible()

let visiblestatus= await page.locator("//button[text()='START']").isVisible()
//if element is visible,then click on start button 
console.log("isvisible status:",visiblestatus)

if(visiblestatus==true)
{
    await page.locator("//button[text()='START']").click()

}
//isDisabled()

let disable= await page.locator("#tuesday").isDisabled()

console.log("disable status:",disable)

if(disable==false)
{
    await page.locator("#tuesday").click()
}

//isEnabled()--checks element is interactable or not
let enablestatus=await page.locator("#name").isEnabled()
{
    console.log("isenabled status:",enablestatus)
    if(enablestatus==true)
    {
        await page.locator("#name").fill("kore")
    }
}

//isEditable()-checks form can accept user input (input,textarea tags)
let editable= await page.locator("#textarea").isEditable()
console.log("editable status:",editable)
if(editable==true)
{
await page.locator("#textarea").fill("72,KS-nilayam,Bangalore")
}

//isChecked()-check whether a checkbox is checked or not

let checked=await page.locator("#saturday").isChecked()

if(checked==false)
{
await page.locator("#saturday").setChecked(true) //select the checkbox
//to uncheck,use uncheck() or uses setChect(false)
await page.locator("#saturday").uncheck()

}

});

Then('I Verify playwright methods part3', async function ()
{

    //await page.goto("https://www.flipkart.com/")

    //mouse hover using hover()
//await page.locator("//span[text()='Login']").hover()
//click on profile 
//await page.locator("//li[text()='My Profile']").click()

//await page.mouse.move(100,500)
//highlight

//await page.getByPlaceholder("Search for Products, Brands and More").highlight() //hilight 

//await page.getByPlaceholder("Search for Products, Brands and More").fill("mobiles")

//getAttribute ()--returns the value of the attribute 

//var attvalue=await page.getByPlaceholder("Search for Products, Brands and More").getAttribute("placehoder")
//console.log("attribute value:",attvalue)
console.log(" ways to clear the text in the textbox")
console.log("using clear method")
await page.locator("#field1").scrollIntoViewIfNeeded()

//await page.locator("#field1").clear()
console.log("using type method -it will append text")
//await page.locator("#field1").type("online")
//clear
//await page.locator("#field1").fill(" ") // clear the textbox

console.log("using keyboard actions")

await page.getByPlaceholder("Enter Name").fill("vani")
await page.keyboard.press("Tab")
await page.getByPlaceholder("Enter EMail").fill("vani@gmail.com")
await page.locator("#field1").press("Control+ A")
await page.keyboard.press("Delete")
await page.keyboard.up("Control")
await page.keyboard.insertText("bhavani")
await page.locator("#field1").pressSequentially("kore")

});

Then('I Verify playwright filters', async function ()
{

//await page.goto("https://www.saucedemo.com/")

//enter username
await page.getByPlaceholder("Username").fill("standard_user")
//enter password
await page.getByPlaceholder("Password").fill("secret_sauce")
//click on login button

await page.locator("#login-button").click()

await page.locator("//*[@class='inventory_item']")

.filter({hasText:'Sauce Labs Onesie'})
.getByRole('button',{name:'Add to cart'}).click() //status changes to Remove


await page.locator("//*[@class='inventory_item']")

.filter({hasText:'Sauce Labs Onesie'})
.getByRole('button',{name:'Remove'}).click() //back to Addto cart status

await page.goto("https://testautomationpractice.blogspot.com/")

await page.locator("//div[@class='form-check form-check-inline']")
.filter({hasText:'frid'}).click()

});

Then('I Verify playwright simple alert', async function (){

    await page.locator("//button[text()='Simple Alert']").scrollIntoViewIfNeeded()
    await page.on('dialog',(dialog)=>{

        console.log("dialog type:",dialog.type())

        console.log("message:",dialog.message())
        dialog.accept()
    })

    await page.locator("//button[text()='Simple Alert']").click
});

Then("I Verify playwright confirmation alert",async function()
{

    await page.locator("//button[text()='Confirmation Alert']").scrollIntoViewIfNeeded()
    await page.on('dialog',(dialog)=>
    {
        console.log("dialog type",dialog.type())
        console.log("alert message",dialog.message())
        //dialog.accept()
        dialog.dismiss()

    })
    await page.locator("//button[text()='Confirmation Alert']").click()
});

Then("I Verify playwright prompt alert",async function()
{

    await page.locator("//button[text()='Prompt Alert']").scrollIntoViewIfNeeded()
    
    await page.on('dialog',(dialog)=>
    {
        console.log("dialog type",dialog.type())
        //console.log("alert message",dialog.message())
        console.log("default value:",dialog.defaultValue())
        dialog.accept()
        //dialog.accept("hi kore how are you")

        
    })
    await page.locator("//button[text()='Prompt Alert']").click()
});

Then ("I Verify single File upload",async function()
{

    console.log("upload single file")

    await page.locator("#singleFileInput").scrollIntoViewIfNeeded()
    //to upload file
    //1st way -wait for the webelement 
    var waitelement=await page.waitForSelector("#singleFileInput",{timeout:5000})

    await waitelement.setInputFiles("C:/Users/user/Desktop/upload.txt")

    await page.locator("//button[text()='Upload Single File']").click()
//2nd way 
//await page.locator("#singleFileInput").setInputFiles("C:/Users/user/Desktop/upload.txt")

//multiple files upload
console.log("multiple files upload")

var multi= await page.waitForSelector("#multipleFilesInput",{timeout:5000})

await multi.setInputFiles(["C:/Users/user/Desktop/upload.txt","C:/Users/user/Desktop/wait.txt"])

await page.locator("//button[text()='Upload Multiple Files']").click()
//2nd way 
//await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/user/Desktop/upload.txt","C:/Users/user/Desktop/wait.txt"])

});

Then ("I Verify playwright Frames",async function(){

    await page.goto("https://ui.vision/demo/webtest/frames/")
    //get the cout of all the frames 

    var totalframes= await page.frames()
    console.log(" all framescout:",totalframes.length)

    //await page.frameLocator("//frame[@src='frame_1.html']").locator("//input[@name='mytext1']").fill("bhavani")
    
    console.log("====================2ndway======================")

    var f1=await page.frameLocator("//frame[@src='frame_1.html']").locator("//input[@name='mytext1']")

    f1.fill("kore")

    console.log("frames by url")

    var frame2url= await page.frame({url :'https://ui.vision/demo/webtest/frames/frame_2.html'})

    await frame2url?.fill("//input[@name='mytext2']","bangalore")
//child frames
    var frame3url= await page.frame({url :'https://ui.vision/demo/webtest/frames/frame_3.html'})

    await frame3url?.fill("//input[@name='mytext3']","bangalore")

    var childframecount= frame3url?.childFrames()
   // console.log("childframes coun:",childframecount)

});
Given('I Verify drag and drop',async function(){

    //using dragTo() we can perform drag and drop actions

    var drag= await page.locator("//div[@id='draggable']")

    var drop= await page.locator("//div[@id='droppable']")

    //scroll into the element 
    await drag.scrollIntoViewIfNeeded()

    await drag.dragTo(drop)


});
Then('I Verify playwright methods part4',async function() {
//selectoptions()

var countrydropdown=await page.locator("#country")

await countrydropdown.scrollIntoViewIfNeeded()

//await countrydropdown.selectOption("Canada")
//await countrydropdown.selectOption("Germany")

console.log("===============select by label of dropdown==========")

    await countrydropdown.selectOption({label:"France"})

    var selectedtext= await page.locator("#country option:checked").textContent()

    console.log("option selected from the dropdown:",selectedtext)
});

//console.log("================windows handling==================")

Then('I verify windows handling', async function () {

    console.log('I launch the browser')

    browser = await chromium.launch({

        headless: false,

        args: ['--start-maximized']
    })

    const context = await browser.newContext({ viewport: null })

    let page1 = await context.newPage()

    var page2 = await context.newPage()

    const page3 = await context.newPage()

    let allPagesCount = context.pages()

    console.log("allPagesCount is:" , allPagesCount.length)// allPagesCount is : 3

    await page1.goto("https://testautomationpractice.blogspot.com/")

    await expect(page1).toHaveTitle("Automation Testing Practice")

    await page2.goto("https://login.salesforce.com/")

    await expect(page2).toHaveTitle("Login | Salesforce")

    await page3.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await expect(page3).toHaveTitle("OrangeHRM")

    await page3.locator("//*[@name='username']").fill("Admin")

    await page3.locator("//*[@name='password']").fill("admin123")

    await page3.locator("//*[@type='submit']").click()

    await allPagesCount[0].bringToFront()

    await page1.getByText("New Tab").scrollIntoViewIfNeeded()

    await page1.getByText("New Tab").click()

    await page1.waitForTimeout(6000)

    allPagesCount = context.pages()

    console.log("allPagesCount is:" + allPagesCount.length)// allPagesCount is : 4

    await allPagesCount[3].close()

    console.log("=====================switch to 2nd page/tab and enetre credentials=========")

    await allPagesCount[1].bringToFront()

    await page2.getByLabel("Username").fill("Quality")

    await page2.getByLabel("Password").fill("Thought")

    console.log("=====================switch to 1st page/tab and enetre credentials=========")

    await allPagesCount[0].bringToFront()

});

//testdata reading from json
// Then('I Verify testdata reading from json file',async function(){
// await page.getByPlaceholder("Enter Name").fill(TestData1.Name)
// await page.getByPlaceholder("Enter EMail").fill(TestData1.Email)
// await page.getByPlaceholder("Enter Phone").fill(TestData1.Phone)
// await page.locator("#textarea").fill(TestData1.Address)
// await page.locator(".wikipedia-search-input").fill(TestData1.Wikipedia)
// await page.locator("//input[@type='submit']").click()



// });

// Then('I Verify testdata reading from json file2',async function(){
// await page.getByPlaceholder("Enter Name").fill(TestData2.Name)
// await page.getByPlaceholder("Enter EMail").fill(TestData2.Email)
// await page.getByPlaceholder("Enter Phone").fill(TestData2.Phone)
// await page.locator("#textarea").fill(TestData2.Address)
// await page.locator(".wikipedia-search-input").fill(TestData2.Wikipedia)
// await page.locator("//input[@type='submit']").click()

// });

// Then('I Verify testdata reading from json file3',async function(){
// await page.getByPlaceholder("Enter Name").fill(TestData3.Name)
// await page.getByPlaceholder("Enter EMail").fill(TestData3.Email)
// await page.getByPlaceholder("Enter Phone").fill(TestData3.Phone)
// await page.locator("#textarea").fill(TestData3.Address)
// await page.locator(".wikipedia-search-input").fill(TestData3.Wikipedia)
// await page.locator("//input[@type='submit']").click()

// })
// //reading testdata from feature file

// Then('I Verify testdata reading from feature file {string},{string},{string},{string},{string}',
//      async function (Name, Email,Phone, Address,wikipedia) {
// // Write code here that turns the phrase above into concrete actions

// await page.getByPlaceholder("Enter Name").fill(Name)
// await page.getByPlaceholder("Enter EMail").fill(Email)
// await page.getByPlaceholder("Enter Phone").fill(Phone)
// await page.locator("#textarea").fill(Address)
//   await page.locator(".wikipedia-search-input").fill(wikipedia)
// await page.locator("//input[@type='submit']").click()

// });  

//from feature file(orangehrm)

Then('I Verify testdata reading from feature file2 {string}, {string}',
  async function (username, password) 
    {

//await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

await page.goto("https://www.facebook.com/")

 await page.getByPlaceholder("Email address or phone number").fill(username)
 await page.getByPlaceholder("Password").fill(password)

 //await expect(page.locator("//*[@name='username']")).toHaveText("Admin")
await page.locator("//*[@type='submit']").click()
 });


    
     




