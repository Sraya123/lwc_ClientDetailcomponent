import { LightningElement } from 'lwc';

export default class Contactcomponent extends LightningElement {
    //not using
    email;
    handleemail(event){
        this.email = event.target.value;
        console.log('Email: ' + this.email);
        this.dispatchEvent(new CustomEvent('emailchanged', { detail: this.email }));
    }
    phonenumber;
    handlephonenumber(event){
        this.phonenumber = event.target.value;
        console.log('Phone Number: ' + this.phonenumber);
        this.dispatchEvent(new CustomEvent('phonenumberchanged', { detail: this.phonenumber }));
    }
}