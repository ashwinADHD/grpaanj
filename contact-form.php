<?php
ob_start();
session_start();
function getCurlData($url)
{
  $curl = curl_init();
  curl_setopt($curl, CURLOPT_URL, $url);
  curl_setopt($curl, CURLOPT_RETURNTRANSFER, 1);
  curl_setopt($curl, CURLOPT_TIMEOUT, 10);
  curl_setopt($curl, CURLOPT_USERAGENT, "Mozilla/5.0 (Windows; U; Windows NT 6.1; en-US; rv:1.9.2.16) Gecko/20110319 Firefox/3.6.16");
  $curlData = curl_exec($curl);
  curl_close($curl);
  return $curlData;
}

if (isset($_POST["name"])) {
                # code...
               
               if(isset($_POST['g-recaptcha-response']) && !empty($_POST['g-recaptcha-response'])){
       
        
        $secret = '6LeUmoIbAAAAAEwLncnJBxZ3ysqxQjFxYwiOdzbm';
        $sitesec = $_POST['g-recaptcha-response'];
       
        $ip = $_SERVER['REMOTE_ADDR'];
        $url = "https://www.google.com/recaptcha/api/siteverify?secret=".$secret."&response=".$sitesec."&remoteip=".$ip;
       
        $res=getCurlData($url);
        $res = json_decode($res,true);
     
        if($res['success']){

                $name = $_POST["name"];
				$phone  = $_POST["phone"];
				$email  = $_POST["email"];
				$message  = $_POST["message"];
                $subject = "Contact Form from Aanjaay Group";
              
                $message = '<html><body>
            <table cellpadding="0" cellspacing="0" width="700px" style="margin:0 auto;font-family: Open Sans, sans-serif;font-size:13px; line-height:16px;" align="center">
              
              <tr style="background-color:#eaeaea">
                <td style="padding:10px;">Name</td><td style="padding:10px;">'.$name.'</td>
              </tr>
            <tr style="background-color:#f5f5f5">
                <td style="padding:10px;">Mobile</td><td style="padding:10px;">'.$phone.'</td>
              </tr>
              <tr style="background-color:#eaeaea">
                <td style="padding:10px;">E-mail </td><td style="padding:10px;">'.$email.'</td>
              </tr>
		
			   <tr style="background-color:#f5f5f5">
                <td style="padding:10px;">Your Message</td><td style="padding:10px;">'.$message.'</td>
              </tr>
             
            </table>
			
			</body></html>';

            $to = 'ceo@aanjaaygroup.com';
            
          //  $to = 'balajiprabu@jbcs.co.in';
           
            $message = html_entity_decode($message);

         include "mail/class.phpmailer.php";
							 	
	$mail = new PHPMailer(); 
	$mail->IsSMTP(); 
	$mail->SMTPDebug = 1;  
	$mail->SMTPAuth = true; 
	$mail->SMTPSecure = 'ssl'; // secure transfer enabled REQUIRED for GMail
	$mail->Host = "smtp.gmail.com";
	$mail->Port = 465; 

	$mail->Username = "smjbtp@gmail.com";
	$mail->Password = "welcome@123";
// 	$mail->Priority = 1;
// 	$mail->CharSet = 'UTF-8';
// 	$mail->Encoding = '8bit';
// 	$mail->ContentType = 'text/html; charset=utf-8\r\n';
	$mail->AddAddress($to);

	 $mail->SetFrom('smjbtp@gmail.com', $name); //admin@generaldrive.in
	$mail->Subject = $subject;
	$mail->Body = $message;
	$mail->IsHTML(true);
	 if($mail->Send()){
		header("location:contact-us.php?msg=success");
                       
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
                          else{
                          // echo "Mailer Error: " . $mail->ErrorInfo;   
                               header("location:contact-us.php?msg=failed");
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
                          	$mail->SmtpClose();
                        }else{
                            header("location:contact-us.php?msg=wrong captcha");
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
                         }else{
                            header("location:contact-us.php?msg=wrong captcha");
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
              }
?>
