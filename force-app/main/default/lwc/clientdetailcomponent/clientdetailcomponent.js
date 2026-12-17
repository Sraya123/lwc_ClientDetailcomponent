import { LightningElement } from 'lwc';
import createContact from '@salesforce/apex/ContactController.createContact';
import toast from 'lightning/toast';
export default class Clientdetailcomponent extends LightningElement {

    firstName;//firstname is initialized with parent value 
    middlename;
    lastname;
    email;
    phoneNumber;
    handlefirstnameselected(event){
        this.firstname = event.detail;
        console.log('First Name in Parent Component: ' + this.firstname);
    }
    handlemiddlenameselected(event){
        this.middlename = event.detail;
        console.log('Middle Name in Parent Component: ' + this.middlename);
    }
    handlelastnameselected(event){
        this.lastname = event.detail;
        console.log('Last Name in Parent Component: ' + this.lastname);
    }
    handleemailevt(event){
        this.email = event.detail;
        console.log('Email in Parent Component: ' + this.email);
    }
    handlephonenumberevt(event){
        this.phoneNumber = event.detail;
        console.log('Phone Number in Parent Component: ' + this.phoneNumber);
    }
    async handleclick(){
        // const contactData = {
        //     firstName: this.firstName,
        //     middleName: this.middlename,
        //     lastName: this.lastname,
        //     email: this.email,
        //     phoneNumber: this.phoneNumber
        // };
    
        // createContact({ firstName: this.firstName, middleName: this.middlename,lastName: this.lastname,email: this.email, phoneNumber: this.phoneNumber })
        //     .then(result => {
        //         console.log('1 Contact created successfully: ' + JSON.stringify(result));
        //     })
        //     .catch(error => {
        //         console.error('1 Error creating contact: ' + JSON.stringify(error));
        //     });

        //     CONSOLE.LOG('Contact Data to be sent to Apex: ' + JSON.stringify({ firstName: this.firstName, middleName: this.middlename,lastName: this.lastname,email: this.email, phoneNumber: this.phoneNumber }));
        try{
            let result = await createContact({ firstName: this.firstName, middleName: this.middlename,lastName: this.lastname,email: this.email, phoneNumber: this.phoneNumber });
            console.log('1 Contact created successfully: ' + JSON.stringify(result));
            this.showToastNotification('Success', 'Contact created successfully!', 'success');
        }catch(error){
            console.log('Error creating contact: ' + JSON.stringify(error));
            this.showToastNotification('Error!', 'Error', JSON.stringify(error.body.pageErrors[0].message),'sticky');
        }
        console.log('after imperative call');
    
}
        showToastNotification(title, message, variant){
            toast.show(
                {
                    label: title,
                    message: message,
                    variant: variant
                }
            )
        }
}