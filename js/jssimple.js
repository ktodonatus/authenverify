
$(document).ready(function(){

    $('#form-submit').submit(function(event){
        event.preventDefault();
        
    var selection = $("#select").val();
    var name = $("#name").val();
    var email = $("#Email").val();
    var selectiona = $("#selecta").val();
    var code = $("#numero").val();
      
       if(code.trim() == "" ){
        $(".statut").html("<span style='color:red;'>Entrez le code ticket</span>");
           $("#code").focus();
           return false;}
   
          else{ $.ajax({
               type: "POST",
               url: 'traitement.php',
               data: {
                   selec: $("#select").val(),
                   name: $("#name").val(),
                   email: $("#Email").val(),
                   selecta: $("#selecta").val(),
                   code: $("#numero").val()
               },
               
           
               beforeSend: function () {
                   $('.bt').attr("disabled","disabled");
                   document.getElementById("load").style.display = "block";
               },
               
               
               success: function(data)
               {
               
                   if (data === 'correct') {
                   var refreshContent = setInterval(function() {
                    document.getElementById("formun").style.display = "none";
                    document.getElementById("formdeux").style.display = "block";
                   }, 10000);
                    
           }
   
                   else {
                     $('.statut').html('<span style="color:red;">Problème de connexion, veuillez réessayer dans quelques minutes.</span>');
                   }
                   
               }
                   
           });
       }	
   });
   });