import { LightningElement } from 'lwc';

export default class Lifecyclehooks extends LightningElement {

    name = 'CloudIntellect';

    constructor(){
        super();
        debugger;
        console.log('constructor called');
        debugger;
    }
    connectedCallback() {
        debugger;
        console.log('connectedCallback called');
        debugger;
    }
    rerendering=true;
    renderedCallback() {
        if(this.rerendering){
        //runs whenever there is a change in UI
        debugger;
        console.log('renderedCallback called');
        debugger;
        this.rerendering=false;
        }
    }
    disconnectedCallback(){
        console.log('disconnectedCallback called');
    }

    flag=true;
    handleClick(){
        this.flag=!this.flag;
    }
}