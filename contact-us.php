<!DOCTYPE html>
<html lang="en">
<head>
<?php include('includes/meta.txt'); ?>
<title>Contact Us - Aanjaay Group |   agrata |  agrata biotech |  animation </title>
<?php include('includes/css.txt'); ?>
</head>
<body class="s4">
<!-- header-start -->
<?php include('includes/header.php'); 
ob_start();
session_start();
?>
<script src='https://www.google.com/recaptcha/api.js'></script>

<!-- header-end -->
<!-- breadcumb-area-start -->
<div class="breadcumb-area bg-with-black">
  <div class="container">
    <div class="row">
      <div class="col-12">
        <div class="breadcumb">
          <h2 class="name">Contact Us</h2>
        </div>
      </div>
    </div>
  </div>
</div>
<!-- breadcumb-area-end -->
<!-- welcome-area-start -->
<!-- welcome-area-end -->
<div class="top-agency-area" id="_top_agency">
  <div class="container">
    <div class="row">
      <div class="col-lg-5 col-md-12 col-sm-12 col-12">
        <div class="sdsw-contact sd-sidebar-widget">
          <h4 class="title">Address</h4>
          <div class="sdswc-info-box"> <span class="icon"><i class="fas fa-map-marker-alt"></i></span>
            <p class="name"> Aanjaay Group</p>
            <p class="info">No.3, 2nd Floor, Swaminathan Street, West Mambalam, Chennai - 600 033, India.</p>
          </div>
          <div class="sdswc-info-box"> <span class="icon"><i class="fas fa-mobile-alt"></i></span>
            <p class="name">Call Us</p>
            <p class="info"><a href="tel:04443564679">+91- 44-4356 4679</a><br><a href="tel:+919884624100">+91-98846 24100</a></p>
          </div>
          <div class="sdswc-info-box"> <span class="icon"><i class="far fa-envelope-open"></i></span>
            <p class="name">Mail Us</p>
            <p class="info"><a href="mailto:ceo@aanjaaygroup.com"> ceo@aanjaaygroup.com</a></p>
          </div>
        </div>
      </div>
      <div class="col-lg-7 col-md-12 col-sm-12 col-12">
        <div class="sdsw-free sd-sidebar-widget">
          <h2 class="title">Online Enquiry</h2>
          <form action="contact-form.php" method="post" enctype="multipart/form-data">
            <div class="sdsw-free-input-box">
              <input type="text" placeholder="Name*" name="name"  required="" />
            </div>
            <div class="sdsw-free-input-box">
              <input type="text" placeholder="Mobile*" name="phone"    onkeypress='validate(event)' pattern="^(?:\(\d{3}\)|\d{3})[- ]?\d{3}[- ]?\d{4,6}$"  required="" />
            </div>
            <div class="sdsw-free-input-box">
              <input type="email" placeholder="Email address*" name="email"  pattern="^[^@]+@[^@]+\.[a-zA-Z]{2,3}$"  required="" />
            </div>
            <div class="sdsw-free-input-box">
              <textarea placeholder="Your Message*"  name="message" required="" ></textarea>
            </div>
			 <div class="sdsw-free-input-box">
        <div class="g-recaptcha" data-callback="correctCaptcha" data-sitekey="6LeUmoIbAAAAAHfjcDf1pWX1GuzVRxD-W9EgcGrl">
            </div></div>
            <div class="sdsw-free-input-box">
              <input type="submit" id="submit" onClick="return validateContact();"  value="Send">
			  <input type="hidden" id="captcha_check" value=""> </input>
            </div>
          </form>
		   <script type="text/javascript">
    function validateContact(){
       
         var captcha_response = grecaptcha.getResponse();
  if(captcha_response.length == 0)
  {
    alert("Captcha cannot be empty");
     
      return false;
  }
    }
    </script>
          <script type="text/javascript">
    function captcha_validation(){
        var val = document.getElementById("6_letters_code").value;
          
        
        $.ajax({
        type: "POST",
        url: "captcha_validate.php",
        data: {val:val},
        cache: false,
        beforeSend: function() {
        $('.loader').html('<img src="images/loader.gif" alt="" width="24" height="24" >');
        },
        success: function(html) {
           var out = html.trim();     
        if(out=='no') {

            document.getElementById("captcha_check").value="1";
         
document.getElementById("capchaspan").innerHTML='Please enter valid capcha code';
document.getElementById('emailid').focus();
return false;
        }else{
             document.getElementById("captcha_check").value="0";
document.getElementById("capchaspan").innerHTML='';
        }
          
      }
      });

}
</script>
          <?php
           if(!empty($_GET['msg']) && $_GET['msg']=='success'){
	
                       
                          echo "<div style='text-align: center;
    color: #FFFFFF;
    width: 100%;
    float: left;
    padding: 1px;
  
    margin: 10px 0;
    font-size: 15px;
    border-radius: 5px;
    background: #5EC555;
    box-shadow: 0px 3px 0px #3CAB32;
    -moz-box-shadow: 0px 3px 0px #3CAB32;
    -webkit-box-shadow: 0px 3px 0px #3CAB32;'>Your Message has been submitted successfully.</div>";
                          }
                          else if(!empty($_GET['msg']) && $_GET['msg']=='failed'){
                              
                              echo "<div style='text-align: center;
    color: #FFFFFF;
    width: 100%;
    float: left;
    padding: 1px;
    
    margin: 10px 0;
    font-size: 15px;
    border-radius: 5px;
    background: #5EC555;
    box-shadow: 0px 3px 0px #3CAB32;
    -moz-box-shadow: 0px 3px 0px #3CAB32;
    -webkit-box-shadow: 0px 3px 0px #3CAB32;'>Message Sending Failed. Plesae try again!</div>";
                          }
                          else if(!empty($_GET['msg']) && $_GET['msg']=='wrong captcha'){
                          
                          echo "<div style='text-align: center;
    color: #FFFFFF;
    width: 100%;
    float: left;
    padding: 1px;
    /* font-weight: bold; */
    margin: 10px 0;
    font-size: 15px;
    border-radius: 5px;
    background: #5EC555;
    box-shadow: 0px 3px 0px #3CAB32;
    -moz-box-shadow: 0px 3px 0px #3CAB32;
    -webkit-box-shadow: 0px 3px 0px #3CAB32;'>Wrong Captcha. Plesae try again!</div>";  
                        }
                        ?>
        </div>
      </div>
    </div>
  </div>
</div>
<!-- top-agency-area-start -->
<div class="top-agency-area" id="_top_agency">
  <div class="container">
    <div class="row">
      <div class="col-lg-8 offset-lg-2 col-md-10 offset-md-1 col-sm-12 col-12">
        <div class="section-title">
          <h2>Location </h2>
        </div>
      </div>
    </div>
    <div class="row">
      <div class="col-lg-12 col-md-12 col-sm-12 col-12">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.8862250520606!2d80.21664241482276!3d13.042913390809113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52679767b4f26b%3A0x71fe1f84ec554bf5!2sAanjaay%20Technologies!5e0!3m2!1sen!2sin!4v1625675928863!5m2!1sen!2sin" width="100%" height="300px" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
      </div>
    </div>
  </div>
</div>
<!-- top-agency-area-end -->
<!-- footer-start -->
<footer>
  <?php include('includes/footer.php'); ?>
  <div class="footer-bottom-area">
    <div class="container">
      <div class="row">
        <div class="col-lg-6 col-sm-12 col-12">
          <div class="fba-left">
            <p>Copyright &copy;
              <script>document.write(new Date().getFullYear());</script>
              <a href="#" >Aanjaay Group</a>, All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</footer>
<!-- footer-end -->
<?php include('includes/scripts.txt'); ?>
<script language='JavaScript' type='text/javascript'>
function refreshCaptcha()
{
	var img = document.images['captchaimg'];
	img.src = img.src.substring(0,img.src.lastIndexOf("?"))+"?rand="+Math.random()*1000;
}
</script>
</body>
</html>
