import { LightningElement,wire } from 'lwc';
import getContactRecord from '@salesforce/apex/Contactcontroller.getContactRecord';
const column=[
    {label:'First Name',fieldName:'FirstName'},
    {label:'Last Name',fieldName:'LastName'}
]
export default class Searchbar0226 extends LightningElement {
    input='';
    columns=column;//assigning the value of column to columns similarly edited in html

    contacts=[];
    handlechange(event){
        this.input=event.target.value;
    }

    //wire as property
    @wire(getContactRecord,{searchName:'$input'})
    getWiredContact;

    //data as it is HTML Push 
    @wire(getContactRecord,{searchName:'$input'})
    getWiredContact(result){
        if(result.data){
             this.contacts=result.data;
             console.log('data'+JSON.stringify(result.data));
        }
        if(result.error){
            console.log('error found'+result.error);
        }
    }
}