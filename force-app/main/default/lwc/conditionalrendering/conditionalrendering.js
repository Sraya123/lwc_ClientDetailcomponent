import { LightningElement } from 'lwc';

export default class Conditionalrendering extends LightningElement {
    flag=true;
 
    handleclick(){
        if(this.flag){
            this.flag=false;
        }else if(this.flag===false){
            this.flag=true;
        }else{
            this.flag="swipe";
        }
        //this.flag = (this.flag === true)?false:true;
        //this.flag = !this.flag;
    }
    
}