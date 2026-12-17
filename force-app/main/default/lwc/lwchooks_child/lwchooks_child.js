import { LightningElement } from 'lwc';

export default class Lwchooks_child extends LightningElement {

    name = 'Child component';

    constructor(){
        super();
        debugger;
        console.log('Child constructor called');
        debugger;
    }
    connectedCallback() {
        debugger;
        console.log('Child connectedCallback called');
        debugger;
    }
    
    renderedCallback() {
      
        //runs whenever there is a change in UI
        debugger;
        console.log('child renderedCallback called');
        debugger;
        
        
    }
     disconnectedCallback(){
        console.log('disconnectedCallback called child');
    }
    
}