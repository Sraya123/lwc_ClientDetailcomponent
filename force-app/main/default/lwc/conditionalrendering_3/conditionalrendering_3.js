import { LightningElement } from 'lwc';

export default class Conditionalrendering_3 extends LightningElement {
    flag = 'slds-hide';
    handleclick(){
        this.flag = (this.flag=='')?'slds-hide':'';
    }
}