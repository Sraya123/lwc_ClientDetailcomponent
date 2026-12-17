
import { LightningElement, wire } from 'lwc';

// Import Apex method
import getSLAMetrics
    from '@salesforce/apex/SLADashboardController.getSLAMetrics';

export default class SlADashboardLWC extends LightningElement {

    // Variables to store KPI values
    totalContracts = 0;
    breachedContracts = 0;
    compliantContracts = 0;
    compliancePercentage = 0;

    error;

    // Call Apex method automatically
    @wire(getSLAMetrics)
    wiredSLAMetrics({ data, error }) {

        if (data) {

            // Assign Apex response to JavaScript variables
            this.totalContracts = data.total;
            this.breachedContracts = data.breached;
            this.compliantContracts = data.compliant;

            this.compliancePercentage =
                Number(data.compliance).toFixed(2);

            this.error = undefined;

        } else if (error) {

            this.error = error;
            console.error('Error loading SLA metrics:', error);

        }
    }
}
