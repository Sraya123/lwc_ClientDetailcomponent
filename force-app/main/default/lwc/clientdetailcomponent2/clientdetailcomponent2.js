import { LightningElement } from 'lwc';
import createContact from '@salesforce/apex/ContactController.CreateContact';
export default class Clientdetailcomponent2 extends LightningElement {

    firstname = "Enter firstname";
    middlename = "Enter middlename";
    lastname = "Enter lastname";
    email = "Enter email";

   handlefirstnameselected(event){
        this.firstname = event.detail;
        console.log('First Name in Parent Component: ' + this.firstname);
    }
    handlemiddlenameselected(event){
        this.middlename = event.detail;
        console.log('Middle Name in Parent Component: ' + this.middlename);
    }
    handlelastnameselected(event){
        this.lastname = event.detail;
        console.log('Last Name in Parent Component: ' + this.lastname);
    }

    handleemailechange(event){
        this.email = event.detail;
        console.log('Email in Parent Component: ' + this.email);
    }
   async handleClick(){
    /*
        createContact({fname: this.firstname,lname: this.lastname,email: this.email })
            .then(result => {
                console.log('Contact created successfully: ' + JSON.stringify(result));
            })
            .catch(error => {
                console.error('Error creating contact: ' + JSON.stringify(error));
            });
    }*/
            try{
            let result = await createContact({fname: this.firstname,lname: this.lastname,email: this.email });
            console.log('Contact created successfully: ' + JSON.stringify(result));
            }catch(error){
                console.error('Error creating contact: ' + JSON.stringify(error));
            }
            
            console.log('After imperative call');

}
    
}