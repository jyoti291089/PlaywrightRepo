import {test} from '../../fixture/crmfixtures'
import contact from '../../testdata/contact.json'
import { random } from '../../utils/random'

test('contact', async({contacts})=>{ //importing contacts from crmfixtures
    test.slow()
    await contacts.opencontacts()
    await contacts.createcontacts()
    let random_func = random()
    let name = contact.firstname + random_func
    let lsname = contact.lastname + random_func
    await contacts.contactdetails(name, lsname)
})