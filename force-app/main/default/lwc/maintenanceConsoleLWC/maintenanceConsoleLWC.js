import { LightningElement, wire } from 'lwc';

import getContracts
    from '@salesforce/apex/MaintenanceConsoleController.getContracts';

const columns = [
    { label: 'Contract Name', fieldName: 'Name' },
    { label: 'Customer', fieldName: 'accountName' },
    { label: 'Start Date', fieldName: 'StartDate__c', type: 'date' },
    { label: 'Expiry Date', fieldName: 'EndDate__c', type: 'date' },
    { label: 'Contract Value', fieldName: 'Value__c', type: 'currency' },
    { label: 'Status', fieldName: 'Status__c' }
];

export default class MaintenanceConsoleLWC extends LightningElement {

    contracts = [];
    columns = columns;
    error;

    @wire(getContracts)
    wiredContracts({ data, error }) {

        if (data) {
            this.contracts = data.map(record => ({
                ...record,
                accountName: record.Account__r
                    ? record.Account__r.Name
                    : ''
            }));

            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.contracts = [];
        }
    }

    // Calculate contract expiry categories
    get expiryBuckets() {

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const counts = {
            Expired: 0,
            '0–30 Days': 0,
            '31–60 Days': 0,
            '61–120 Days': 0,
            'Over 120 Days': 0
        };

        this.contracts.forEach(contract => {

            if (!contract.EndDate__c) {
                return;
            }

            const [year, month, day] =
                contract.EndDate__c.split('-').map(Number);

            const expiryDate = new Date(year, month - 1, day);

            const daysRemaining = Math.round(
                (expiryDate - today) / (1000 * 60 * 60 * 24)
            );

            if (daysRemaining < 0) {
                counts.Expired++;
            } else if (daysRemaining <= 30) {
                counts['0–30 Days']++;
            } else if (daysRemaining <= 60) {
                counts['31–60 Days']++;
            } else if (daysRemaining <= 120) {
                counts['61–120 Days']++;
            } else {
                counts['Over 120 Days']++;
            }
        });

        return Object.keys(counts).map(label => ({
            label,
            count: counts[label]
        }));
    }
}