import { LightningElement } from 'lwc';

export default class Contact_new extends LightningElement {

    email;
    handleemailchange(event){
        const email = event.target.value;
        console.log('Email: ' + email);
        this.dispatchEvent(new CustomEvent('emailchanged', { detail: email }));
    }
    phoneNumber;
    handlephonenumber(event){
        const phoneNumber = event.target.value;
        console.log('Phone Number: ' + phoneNumber);
        this.dispatchEvent(new CustomEvent('phonenumberchanged', { detail: phoneNumber }));
    }
}