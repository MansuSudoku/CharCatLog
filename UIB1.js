/* note for later layout implemention of canvas and description on the same level occupying half screen each
:- there is a variable called screen which has a attribute called availWidth so we can try to size the two forms to occupy half this availWidth on the same horizontal level by setting their width setting in the javascript intialise function, which will also make sure that their float settings are correctly set (perhaps one left, and one right).
*/



const ValErrorColour = "red";
const ValValidColour =   "yellow"; 

const scale = 55;
const pad = 4;
const widthcell=scale;
const heightcell=scale ;
const fontSize =19;
const cluefontSize =12;
var fontName = 'Verdana';
var CatalogueSize = 10;   // should be intialised to zero and read from the cataloge record size
var thumbWidth =100;
var thumbHeight =100;
var thumbRowSize = 7;
var CatalogueIndex = 0;
var arrCatItems = [];

//arrCatItems.push(new item());
/*
const canvas = document.getElementById('myCanvas');

var ctx = canvas.getContext('2d');


*/











function ToolDigButtonClicknew(strID, ev){
var lastChar = strID[strID.length-1];
var curdigit = parseInt(  lastChar );
var canId = "ButCanv"+curdigit;

var BtCanv = document.getElementById(canId);
var OutCanv = document.getElementById("myCanvas");

var selItemIndex = CatalogueIndex + curdigit; 
var outDisc = document.getElementById("ItDesc");
outDisc.innerHTML = arrCatItems[selItemIndex].description + arrCatItems[selItemIndex].locImage; //+ //arrCatItems[selItemIndex].imageAddress;
var OutPrice = document.getElementById("cost");
OutPrice.innerHTML = "£"+arrCatItems[selItemIndex].price;

var contx = OutCanv.getContext('2d');

contx.drawImage(BtCanv, 0, 0, 40, 40, 0, 0, OutCanv.width, OutCanv.height);
if(arrCatItems[selItemIndex].locImage.length > 0){
var ldbmp = new Image(arrCatItems[selItemIndex].locImage);
  ldbmp.onload = function (){
contx.drawImage(ldbmp, 0, 0, OutCanv.width, OutCanv.height); 
}
ldbmp.src = arrCatItems[selItemIndex].locImage;
}else{
var ldbmp = new Image(arrCatItems[selItemIndex].imageAddress);
  ldbmp.onload = function (){
contx.drawImage(ldbmp, 0, 0, OutCanv.width, OutCanv.height); 
}
ldbmp.src = arrCatItems[selItemIndex].imageAddress;

}

}

/* func to paint button's canvas with the relavant thumbnail based on catalog index and position of button in the list */ 
function applyCanvasThumNail(Cnvs, catIndex, thumbPos){

var ThumbNails = document.getElementById("Tiles");
var ctx = Cnvs.getContext('2d');
var thumbIndex = catIndex + thumbPos;
if (thumbIndex >= CatalogueSize) 
  thumbIndex = thumbIndex - CatalogueSize;
var thumbX = thumbIndex % thumbRowSize;
var thumbY = Math.floor(thumbIndex/thumbRowSize);

ctx.drawImage(ThumbNails, thumbX*thumbWidth, thumbY*thumbHeight, thumbWidth, thumbHeight, 0, 0, Cnvs.width, Cnvs.height);
return;
}

function renderThumbnails(){
for (let j = 0 ; j < 6 ; j++){

     
var pic = document.getElementById("ButCanv"+j);
applyCanvasThumNail(pic, CatalogueIndex, j);

 }
return;
}


function initializeToolBar()
{
 var Tooltable = document.getElementById("myTools");
 var trs = Tooltable.getElementsByTagName("tr");
var tds = document.getElementsByTagName("td");

var ThumbNails = document.getElementById("Tiles");

var indexX =0;
var indexY =0;

var DigitBtns = [];
for (let j = 0 ; j < 6 ; j++){

     
   DigitBtns[j] = document.createElement("button");
DigitBtns[j].type="button";
   var pic = document.createElement("canvas");
    pic.width = 40;
    pic.height = 40;
    pic.id = "ButCanv"+ (j);
 

//var ctx = pic.getContext('2d');
//ctx.drawImage(ThumbNails, indexX*100, indexY*100, 100, 100, 0, 0, 40, 40);
applyCanvasThumNail(pic, CatalogueIndex, j);

indexX++;
if (indexX>4){
indexX = 0;
indexY++;
}

 //if( j == 5)
DigitBtns[j].appendChild(pic);
     
 DigitBtns[j].width = 30;     
   DigitBtns[j].height = 30;  
   DigitBtns[j].bgColor = "red";
 //  DigitBtns[j].innerHTML =j;
   DigitBtns[j].id = "ToolDigBtn" + (j) ;
    DigitBtns[j].addEventListener('click', ToolDigButtonClicknew.bind(this,  DigitBtns[j].id));
//     Tooltable.row[0].cell[0].appendChild(DigitBtns[j]); 
     tds[j].appendChild(DigitBtns[j]);
}
}//end of initialize toolbar











function initCatscrollButs(){

var butScrollF = document.getElementById("ScF");
    butScrollF.addEventListener('click', function () {
      CatalogueIndex++;
      if(CatalogueIndex>=CatalogueSize) CatalogueIndex=0;
	renderThumbnails();
    });

var butScrollB = document.getElementById("ScB");
    butScrollB.addEventListener('click', function () {
      CatalogueIndex--;
      if(CatalogueIndex <= 0) CatalogueIndex=CatalogueSize -1;
	renderThumbnails();
    });

var CatLoad = document.getElementById("LoadCat");
    CatLoad.addEventListener('click', function (){
let fr = new FileReader();
    fr.onload = function () {
    let strData = fr.result;		
    console.log(strData );
    strUnpackCat(strData);
	}

   let filename = new Blob;
    filename.text ="UIB1.js";

          console.log("about to read UIB1.js");
      fr.readAsText(filename);
      console.log("Fileload complete");

});



}


function strUnpackCat( dataStr){
  let strRecsArr = dataStr.split('https:');

 // arrCatItems = new [strRecsArr.length];

var recIndex = 0;
  for(i=2; i< strRecsArr.length; i++ ){

  var fieldsArr = strRecsArr[i].split('¬');	
  // if((fieldsArr.length==7) &&(fieldsArr[6].substring("RUE")>=0)){
  if((fieldsArr.length==7) &&(fieldsArr[6].indexOf("TRUE")>=0)){
  arrCatItems.push( new items()); 

  if(fieldsArr[0].substring("drive.google.com")>=0){
  arrCatItems[recIndex].imageAddress = "https" + fieldsArr[0]; }else{
  arrCatItems[recIndex].locImage = fieldsArr[0].substring(2);
  }

  arrCatItems[recIndex].description = fieldsArr[1];
  arrCatItems[recIndex].category = parseInt(fieldsArr[2]);
  arrCatItems[recIndex].thumbX = parseInt(fieldsArr[3]);
  arrCatItems[recIndex].thumbY = parseInt(fieldsArr[4]);
  arrCatItems[recIndex].price = fieldsArr[5];



 
    recIndex++;
   } //end if
 //  CatalogueSize = recIndex;
  }
}


function initFileEventHand(){
//alert("reached init");

var fileIn = document.getElementById('inputfile');
            fileIn.addEventListener('change', function () {
 
                let fr = new FileReader();
                fr.onload = function () {
                  let strData = fr.result;
		  strUnpackCat(strData);

		//  let strRecsArr = strData.split('https:');			
		//console.log(strData );

                }
                console.log("about to read");
                fr.readAsText(this.files[0]);
            })

 window.onload = null ;
//alert("done Init func");

}



function initWWWFileEventHand(){
//alert("reached init");

document.getElementById('inputfile')
            .addEventListener('change', function () {
 
                let fr = new XMLHttpRequest();
                fr.onload = function () {

        
                  let strData = this.responseText;
;
		//alert(fr.result);
	        let Groups = strData.substring(strData.indexOf("Groups"), strData.indexOf("UndoMark"));
                   //alert(Groups);
                   //string ops to narrow down the groups only to pass as first paramater  
                   LoadGame(Groups, newBoard.KSudGrps, newBoard.KSudGrid); 
document.getElementById("timer").innerHTML = "Clock here now =Starting";

newBoard.clockInterval = setInterval(updateTimer, 1000);

                }
                //alert("about to read");



          //fr.readAsText(this.files[0]);
fr.open("GET", "https://drive.google.com/uc?export=view&id=1MoABbA3hv8OpAFOP_ImPoqMP_ULxyqlk" , true);
fr.send();


            })

 window.onload = null ;
//alert("done Init func");

}


function main()
 {

//alert("main reached");
console.log("main code begin");
initializeToolBar();
initCatscrollButs();
initFileEventHand();
}
