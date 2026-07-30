import {test} from '../../fixture/crmfixtures'
import opportunity from '../../testdata/opportunity.json'

test('create_opportunity', async({opports})=>{ 
    await opports.openopportunity()
    await opports.createopportunity()
    await opports.opportunitydetails(opportunity.opportunityname)
})