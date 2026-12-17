import { LightningElement } from 'lwc';

export default class Reactiveproperty extends LightningElement {
    name;
    fname='cloud';//property
    handlechange(event){
        this.name = event.target.value;
        console.log('name value '+this.name);
    }
    handleclick(){
        console.log('button clicked');
    }
}