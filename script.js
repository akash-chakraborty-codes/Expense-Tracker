const obj={
    "Food":[],
    "Cost":[],
    "Date":[]
}
const add=document.querySelector('.adding')
const table=document.querySelector('#myTable')

add.addEventListener('click',()=>{
    let html=`
        <tr>
            <td><input type="text" list="suggestions">
                <datalist id="suggestions">
                        <option value="Burger"></option>
                        <option value="Pizza"></option>
                        <option value="Biryani"></option>
                        <option value="Kebab"></option>
                        <option value="Chicken Roll"></option>
                </datalist>
                        </td>
                        
                        <td><input type="number"></td>
                        <td><input type="date"></td>
                        <td><button class="state_btn">Save</button></td>
                    </tr>
    `
    table.insertAdjacentHTML("beforeend",html);
})
function sum(arr){
    total=0
    for (el of arr){
        total+=el
    }
    return total
}
const op=document.querySelector('#total')
table.addEventListener('click', (e) => {

    if (e.target.classList.contains('state_btn')) {

        if (e.target.textContent === 'Save') {
            if (e.target.textContent === 'Save') {

            let row = e.target.closest("tr");
            let inputs = row.querySelectorAll("input");

            obj.Food.push(inputs[0].value);
            obj.Cost.push(Number(inputs[1].value));
            obj.Date.push(inputs[2].value);

            e.target.textContent = 'Delete';

            console.log(obj);
            op.textContent=sum(obj.Cost)
        }


        }
        else if (e.target.textContent === 'Delete') {
            e.preventDefault();
            let row=e.target.closest("tr");
            let index= row.rowIndex-1;
            obj.Food.splice(index, 1);
            obj.Cost.splice(index, 1);
            obj.Date.splice(index, 1);

            row.remove();
            op.textContent=sum(obj.Cost)
        }

    }

});

