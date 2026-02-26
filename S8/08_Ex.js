const userList = [];

document.querySelector("#btn-ajouter").addEventListener("click", function(e){
    e.preventDefault();

    let nom = document.querySelector("#nom").value;
    let prenom = document.querySelector("#prenom").value;
    let age = +document.querySelector("#age").value;

    const userInfo = {
        nom: nom,
        prenom: prenom,
        age: age
    };

    userList.push(userInfo);

    document.querySelector("#nom").value = "";
    document.querySelector("#prenom").value = "";
    document.querySelector("#age").value = "";

});
/*document.querySelector("#btn-afficher").addEventListener("click", function(){
    console.log(userList);
    document.querySelector("#result").innerText = " *Nom: " + userList[userList.length - 1].nom +" "+" *Prenom:"+userList[userList.length - 1].prenom+" "+" *Age: " + userList[userList.length - 1].age;
});*/
document.querySelector("#btn-afficher").addEventListener("click", function(){
    if(userList.length === 0){
        document.querySelector("#result").innerHTML = "Aucun utilisateur"
        return;
    };
    let table = `
        <table border="1">
            <tr>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Age</th>
            </tr>
    `;

    userList.forEach(user => {
        table += `
            <tr>
                <td>${user.nom}</td>
                <td>${user.prenom}</td>
                <td>${user.age}</td>
            </tr>
        `;
    });

    table += "</table>";

    document.querySelector("#result").innerHTML = table;

});



