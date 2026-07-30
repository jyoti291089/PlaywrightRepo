import {test} from '../../fixture/crmfixtures'
import product from '../../testdata/product.json'

test('create_product', async({products})=>{
    test.slow()
    await products.openproduct()
    await products.createproduct()
    await products.productdetails(product.productname)
})