import { LightningElement,api } from 'lwc';

export default class Lwctoflow extends LightningElement {
    //by default private reactive, to make it public use @api
    @api messageFromFlow='from LWC';
}