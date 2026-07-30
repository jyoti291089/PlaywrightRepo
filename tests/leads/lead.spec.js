import {test} from '../../fixture/crmfixtures' //../ is used for going to one folder above
import lead from '../../testdata/lead.json'
import { random } from '../../utils/random'

test('lead_page', async({leads})=>{
    test.slow()
    await leads.openleads()
    await leads.clickcreatelead()
    let random_func = random()
    let name = lead.firstname + random_func
    let lsname = lead.lastname +random_func
    let compname = lead.company_name + random_func
    await leads.leaddetails(name, lsname, compname)
    
})