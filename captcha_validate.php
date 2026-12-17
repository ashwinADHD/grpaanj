<?php
ob_start();
session_start();

$val = $_POST['val'];

if(!empty($val)){  $letters_code = $val;}else{$letters_code = "";}

echo $_SESSION['6_letters_code'];
if($letters_code == $_SESSION['6_letters_code']){
echo "yes";
}
else{
echo "no";
}
?>