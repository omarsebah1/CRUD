let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let categeory = document.getElementById('categeory');
let submit = document.getElementById('submit');

let mood = 'create';
let tem;

//get total
function getTotal()
{
    if(price.value != '')
    {
        let result = (+price.value + +taxes.value + +ads.value ) - +discount.value
        total.innerHTML =   result;
        total.style.background = 'green';
    }else 
    {
        total.innerHTML = '';
        total.style.background ='rgb(184, 23, 23)';
    }
}






//creat ptoduct
let dataPro;
if(localStorage.product != null)
{   
    dataPro = JSON.parse(localStorage.product);
}else
{
    dataPro = [];
}


submit.onclick = function(){
    let newPro = {
        title:title.value.toLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        categeory:categeory.value.toLowerCase(),
    }


    if (title.value != '' && price.value != '' && count.value <100){
        if(mood === 'create'){
            // count
            if(newPro.count > 1) {
                for(let i=0 ; i < newPro.count ; i++){
                    dataPro.push(newPro);
                }
            }else{
                dataPro.push(newPro);
            }
        }else{
            dataPro [  tem ] = newPro ;
            mood = 'create';
            submit.innerHTML = 'create';
            count.style.display = 'block';
        } 
        clear()
    }
    
    
        
        

    
    
// save localstorge
    localStorage.setItem('product', JSON.stringify(dataPro));
    console.log(dataPro);
    
    show()
}







//clear inputs 

function clear(){
    title.value='';
    price.value='';
    taxes.value='';
    ads.value='';
    discount.value='';
    total.innerHTML='';
    count.value='';
    categeory.value='';
}


//read


function show(){
    getTotal()
    let table = '';
    for(let i =0 ; i < dataPro.length ; i++){
        table += `
        <tr>
            <td>${i+1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].categeory}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
        </tr>
        `
    }
    document.getElementById('tbody').innerHTML = table ;

    let btnDeleteAll = document.getElementById('deleteAll');

    
        if(dataPro.length > 0){
        btnDeleteAll.innerHTML=`
        <button onclick="deleteALl()"> Delete All (${dataPro.length}) </button>
        `
    }else{
        btnDeleteAll.innerHTML='';
    }

    
    
}
show()



//delete
function deleteData(i)
{
    dataPro.splice(i,1);
    localStorage.dataPro = JSON.stringify(dataPro);
    show();
}

function deleteALl()
{
    localStorage.clear();
    dataPro.splice(0); // which means every thing in that data will be erased ...
    show();
}




//update 

function updateData(i) 
{
    title.value    = dataPro[i].title;
    price.value    = dataPro[i].price;
    taxes.value    = dataPro[i].taxes;
    ads.value      = dataPro[i].ads;
    discount.value = dataPro[i].discount;   
    getTotal()
    count.style.display = 'none';
    categeory.value =dataPro[i].categeory;
    submit.innerHTML= 'update';
    mood='update';
    tem =i;
    scroll({
        top:0,
        behavior:'smooth'
    })


}








//search
let search = document.getElementById('search');
let searchMood = 'title';
function  getSearchMood(id){

    if(id == 'titleSearch'){
        searchMood = 'title';
        search.placeholder = 'Search by Title'
    }else{
        searchMood = 'category';
        search.placeholder = 'Search by Category';
    }
    search.focus();
    search.value = '';
    show();
    
}

function searchData(value){
    let table ='';
    if(searchMood == 'title'){
        for(let i = 0 ; i < dataPro.length ; i++){
                if(dataPro[i].title.includes(value.toLowerCase())){
                    table += `
                            <tr>
                                <td>${i+1}</td>
                                <td>${dataPro[i].title}</td>
                                <td>${dataPro[i].price}</td>
                                <td>${dataPro[i].taxes}</td>
                                <td>${dataPro[i].ads}</td>
                                <td>${dataPro[i].discount}</td>
                                <td>${dataPro[i].total}</td>
                                <td>${dataPro[i].categeory}</td>
                                <td><button onclick="updateData(${i})" id="update">update</button></td>
                                <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
                            </tr>
                            `

                }    
        }
    }else{
        for(let i = 0 ; i < dataPro.length ; i++){
                if(dataPro[i].categeory.includes(value.toLowerCase())){
                    table += `
                            <tr>
                                <td>${i+1}</td>
                                <td>${dataPro[i].title}</td>
                                <td>${dataPro[i].price}</td>
                                <td>${dataPro[i].taxes}</td>
                                <td>${dataPro[i].ads}</td>
                                <td>${dataPro[i].discount}</td>
                                <td>${dataPro[i].total}</td>
                                <td>${dataPro[i].categeory}</td>
                                <td><button onclick="updateData(${i})" id="update">update</button></td>
                                <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
                            </tr>
                            `

                }    
        }
    }



    
    document.getElementById('tbody').innerHTML = table ;
}













//cleab datat 




