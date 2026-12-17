import { LightningElement,wire } from 'lwc';
import MessageChannel from '@salesforce/messageChannel/messageStringChannel__c';
import { publish, MessageContext} from 'lightning/messageService';
export default class SenderLWC extends LightningElement {

   msg;
   @wire(MessageContext)
   msgContext;

   handleChange(event){
    this.msg=event.target.value;
   }
   handleClick(){
    const payload = {
        m: this.msg
    };
    publish(this.msgContext,MessageChannel,payload);
   }
}