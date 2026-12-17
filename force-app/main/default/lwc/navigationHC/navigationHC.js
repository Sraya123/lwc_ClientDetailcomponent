import { LightningElement } from 'lwc';
import { NavigationMixin } from "lightning/navigation";
export default class NavigationHC extends NavigationMixin(LightningElement) {

    handleclick(){
        /*
        this[NavigationMixin.Navigate]({
            type: "standard__recordPage",
            attributes: {
                recordId: '001NS00002XA0dHYAT',
                objectApiName: "Account",
                actionName: 'view'
            },
        }); */

        /*
        this[NavigationMixin.Navigate]({
            type: "standard__webPage",
            attributes: {
                url: 'https://www.google.com'
            },
        }); */

        /*
        this[NavigationMixin.Navigate]({
            type: "standard__objectPage",
            attributes: {
                objectApiName: 'Case',
                actionName: 'list'
            },
            state: {
                filterName: 'MyCases' // Use 'Recent', 'All', or a List View ID
            }
        });
        */
        /*
       this[NavigationMixin.Navigate]({
            type: "standard__app",
            attributes: {
                appTarget: 'standard__Sales'
            }
        });*/

        this[NavigationMixin.GenerateUrl]({
            type: "standard__recordPage",
            attributes: {
                recordId: '001NS00002XA0dHYAT',
                objectApiName: "Account",
                actionName: 'view'
            },
        }).then(url => {
            console.log('url', url);
            window.open(url, "_blank");
        })
        .catch(error => { 
            console.log(error);
        });
    }
}