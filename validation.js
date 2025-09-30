$(document).ready(function () {
    $('#signup').validate({
        rules: {
            fname: {
                required: true,
                minlength: 5,


            },
            sname:{
                 required: true,
                minlength: 5,
            },
            mobile:{
                required:true
            },
            password:{
                required:true,
                minlength: 8
            },
            date:{
                required: true
            },
             month:{
                required: true
            },
             year:{
                required: true
            },
            gender:{
                required:true
            }
        },
        messages:{
            fname:{
                required:"please enter the first name",
                minlength:"please enter minimun five letters"
            }
        }
    })
});