import { LightningElement, api } from 'lwc';

export default class NameComponent2 extends LightningElement {
    @api fname;
    mname;
    lname;
    handlefirstname(event) {
        this.fname = event.target.value;
        console.log('Name Component2: First Name:'+this.fname);
        this.dispatchEvent(new CustomEvent('firstnametrigger', {detail: this.fname}));
        
    }
    handlemiddlename(event) {
        this.mname = event.target.value;
        console.log('Name Component2: Middle Name:'+this.mname);
        this.dispatchEvent(new CustomEvent('middlenametrigger', {detail: this.mname}));
    }
    handlelastname(event) {
        this.lname = event.target.value;
        console.log('Name Component2: Last Name:'+this.lname);
        this.dispatchEvent(new CustomEvent('lastnametrigger', {detail: this.lname}));
    }
}