public class Practise {
    public void displaycases(set<Id> accId){
        
        list<aggregateResult> aggr = [Select AccountId, COUNT(id) totalprio from Case 
                                      where Priority='High' and AccountId IN: accId 
                                      Group By AccountId];
        map<Id,Integer> mpp = new map<Id,Integer>();
        for(aggregateResult ar: aggr){
            mpp.put((Id)ar.get('AccountId'),(Integer)ar.get('totalprio'));
            
            //System.debug(mpp.get('AccountId'));
            //System.debug(mpp.get('totalprio'));

        }
        for (Id acccId : mpp.keySet()) {
    	Integer total = mpp.get(acccId);
    	System.debug('AccountId: ' + acccId + ' Total: ' + total);
		}
    
        System.debug(aggr);
    }
    public list<Account> getdata(){
        list<Account> acclist = [Select Id,Name from Account];
        system.debug(acclist);
        return acclist;
    }
}