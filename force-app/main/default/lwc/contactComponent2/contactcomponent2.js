import { LightningElement } from 'lwc';

export default class Contactcomponent2 extends LightningElement {

    email;
    homeaddress;
    handleemail(event){
        this.email = event.target.value;
        console.log('Email in Child Component: ' + this.email);
        this.dispatchEvent(new CustomEvent('emailchangetrigger',{detail:this.email}));
    }
    handlehomeaddress(event){
        this.homeaddress = event.target.value;
        console.log('Home Address in Child Component: ' + this.homeaddress);
        this.dispatchEvent(new CustomEvent('homeaddresschangetrigger',{detail:this.homeaddress}));
    }
}