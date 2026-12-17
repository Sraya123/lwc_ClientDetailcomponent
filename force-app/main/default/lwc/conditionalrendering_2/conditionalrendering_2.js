import { LightningElement } from 'lwc';

export default class Conditionalrendering_2 extends LightningElement {
    flag=true;
    handleclick(){
        this.flag = !this.flag;
    }
}