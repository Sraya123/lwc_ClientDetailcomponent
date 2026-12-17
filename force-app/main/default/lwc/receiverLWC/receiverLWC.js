import { LightningElement,wire } from 'lwc';
import MessageChannel from '@salesforce/messageChannel/messageStringChannel__c';
import { subscribe, MessageContext } from 'lightning/messageService';
export default class ReceiverLWC extends LightningElement {

    receivedMessage;

    @wire(MessageContext)
    msgContext 

    connectedCallback(){
        this.subscribeMessage();
    }

    subscribeMessage(){
        subscribe(
            this.msgContext,
            MessageChannel,
            (Message) => this.handleMsg(Message)
        )
    }
    handleMsg(Message){
        console.log('MessageReceived:'+JSON.stringify(Message));
        this.receivedMessage=Message.m;
    }


}