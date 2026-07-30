import {test as base} from './login' //the login page is in the same fixture folder only hence used ./
import {leadclass} from '../pages/leads'
import {contactclass} from '../pages/contacts'
import { opportunityclass } from '../pages/opports'
import {productclass} from '../pages/products'

export let test = base.extend({ 
    leads : async({login},use)=>{  //we are using login as fixture
        let lead = new leadclass(login)  //crm fixture creating the object here
        await use(lead)
    },
    contacts: async ({login},use)=>{
        let contact =new contactclass(login)
        await use(contact)
    },
    opports: async({login},use)=>{
        let opportunity = new opportunityclass(login)
        await use(opportunity)
    }, 
    products: async({login},use)=>{
        let product = new productclass(login)
        await use(product)
    }
})