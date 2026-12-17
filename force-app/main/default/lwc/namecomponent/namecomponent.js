import { LightningElement,api } from 'lwc';

export default class Namecomponent extends LightningElement {

    @api fname;//private reactive so the data is passed from here, @api to make it public and reactive so that the 
    // data can be passed from parent to child and vice versa
    mname;
    lname;
    handlefirstname(event){
        this.fname = event.target.value;
        console.log('First Name: ' + this.fname);
        this.dispatchEvent(new CustomEvent('firstnameselected', { detail: this.fname }));//reach to immediate parent 
    }
    handlemiddlename(event){
        this.mname = event.target.value;
        console.log('Middle Name: ' + this.mname);
        this.dispatchEvent(new CustomEvent('middlenameselected', { detail: this.mname }));//reach to immediate parent 
    }
    handlelastname(event){
        this.lname = event.target.value;
        console.log('Last Name: ' + this.lname);
        this.dispatchEvent(new CustomEvent('lastnameselected', { detail: this.lname }));//reach to immediate parent 
    }
}