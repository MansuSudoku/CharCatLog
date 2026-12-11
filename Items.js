class items {

imageAddress = "" ;
description = "" ;
category = -1;
thumbX = -1;
thumbY = -1;
imagePtr = null ;
price = "0.00"


items(){
this.imageAddress = "" ;
this.locImage = "";
this.description = "" ;
this.category = -1;
this.thumbX = -1;
this.thumbY = -1;
this.imagePtr = null ;
this.price = "0.00"
return;
}

/*
  items( ItemFields)
  {
  //    MessageBox.Show(ItemFields);

      var fieldArr = ItemFields.split("¬");
      if (fieldArr.length == 7)
      {
          if (fieldArr[6].Contains("TRUE")) {
              imageAddress = "https" + fieldArr[0];
              description = fieldArr[1];
              category = int.parse(fieldArr[2]);
              thumbX = int.parse(fieldArr[3]);
              thumbY = int.parse(fieldArr[4]);
              price = fieldArr[5];
          }
      }
      else console.log("Field length =" + fieldArr.Length);
return ;
  }

*/

}