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

class GrpObj {
   constructor(val,IndexArr){
   this.testval = false;
    this.GrpVal = val;
    this.GrpIndedArray = IndexArr;
    this.clueErr = false;
    }


displayGroupObj(GrpObj){
  
 for (let i =0; i < GrpObj.GrpIndedArray.length ; i++){
var posxy = GrpObj.GrpIndedArray[i];
var y = posxy % 10;
var x = Math.floor(posxy / 10);
if(GrpObj.clueErr == true){
newBoard.KSudGrid[y-1][x-1].valErr = true;
newBoard.KSudGrid[y-1][x-1].DispReady = true;

newBoard.KSudGrid[y-1][x-1].displayCanvasGridObj();}
}

}

}



class GridObj {

constructor( xpos, ypos){
this.val = 0;
this.isEditable= true;
this.groupIndex =-999;
this.groupVal=-1;
this.x = xpos;
this.y = ypos;
this.bTop = false ;
this.bRight = false ;
this.bBottom = false ;
this.bLeft = false ;
this.combs = ""; //+xpos+ypos;

this.valErr = false;
this.clueErr =false;
this.DispReady = false;



} // end of constructor

displayCanvasGridObj(){
//if (this.val==0) return;
//var canvas = document.getElementById('myCanvas');
//if (canvas.getContext) {
//var ctx = canvas.getContext('2d');

if(ctx){


// here put the code to display one gridObj
/*
var scale = 55;
var pad = 4;
var widthcell=scale;
var heightcell=scale ;
var fontSize =19;
var cluefontSize =12;
var fontName = 'Verdana';
*/

ctx.strokeStyle = "black";
ctx.lineWidth =1;

ctx.fillStyle = "purple"
ctx.fillRect(this.x*widthcell, this.y*heightcell, widthcell, heightcell);
ctx.setLineDash([1, 0]);
ctx.strokeRect(this.x*widthcell, this.y*heightcell, widthcell, heightcell);



//const ValErrorColour = "red"; 
//const ValValidColour =  "black"

ctx.fillStyle = ValValidColour; //"black";
//ctx.font = "16px Verdana";
ctx.font = ''+ fontSize +'px '+ fontName ;
if(this.val >0)
{    //  remove = after testing as zero denotes empty 

if (this.valErr == true)
 ctx.fillStyle = ValErrorColour ;
ctx.fillText(this.val , this.x*widthcell+ (widthcell/3)    , this.y*heightcell+fontSize+ (heightcell/3) );
}else {
ctx.fillStyle =  ValValidColour ; //"yellow"; //ValErrorColour;//"red";
ctx.fillText(" " , this.x*widthcell+ (widthcell/3)    , this.y*heightcell+fontSize+ (heightcell/3) );

if(this.combs.length > 1){
ctx.fillStyle = "yellow ";
ctx.font = ''+ 8 +'px '+ fontName ;
 ctx.fillText(this.combs , this.x*widthcell+ pad    , this.y*heightcell+fontSize+ (heightcell/2) );
}


}
// put else here to empty griditem with fillrect


ctx.setLineDash([7, 3]);
ctx.lineWidth =1;
if(this.bTop){

 ctx.moveTo(this.x*widthcell, this.y*heightcell+pad);
 ctx.lineTo(this.x*widthcell+ widthcell, this.y*heightcell+pad);
ctx.strokeStyle = "yellow"; // "red";
ctx.stroke();
}
if(this.bBottom){
 ctx.moveTo(this.x*widthcell, this.y*heightcell+heightcell-pad);
 ctx.lineTo(this.x*widthcell+ widthcell, this.y*heightcell +heightcell-pad);
ctx.strokeStyle = "yellow";
ctx.stroke();
}

if(this.bLeft){
 ctx.moveTo(this.x*widthcell+pad, this.y*heightcell);
 ctx.lineTo(this.x*widthcell+pad, this.y*heightcell+heightcell);
ctx.strokeStyle = "yellow";
ctx.stroke();
}

if(this.bRight){
 ctx.moveTo(this.x*widthcell+widthcell-pad, this.y*heightcell);
 ctx.lineTo(this.x*widthcell+ widthcell-pad, this.y*heightcell +heightcell);
ctx.strokeStyle = "yellow";
ctx.stroke();
}


if(this.groupVal >=0)
{

//var testout  = newBoard.KSudGrps[this.groupIndex].testval;
//if (testout)
//var bGroupTotal = newBoard.KSudGrps[this.groupIndex].clueErr;
////else 
//var bGroupTotal = false;

if(this.clueErr == false)
ctx.fillStyle = "white";
else  ctx.fillStyle = "red";
//ctx.font = "10px Verdana";
ctx.font = ''+ cluefontSize +'px '+ fontName 
ctx.fillText(this.groupVal, this.x*widthcell+pad+2, this.y*heightcell+cluefontSize+pad+2 );
}



} // if ctx
DrawQuads();
this.DispReady = false;

}



displayGridObj(){
var strbttnId = "Bttn"+this.x + this.y;
var outButton = document.getElementById(strbttnId);
var paraTab = outButton.childNodes[0];
if(this.groupVal >=0)
paraTab.rows[0].cells[0].innerHTML = this.groupVal;
if(this.val > 0)
paraTab.rows[1].cells[0].innerHTML = this.val;
paraTab.rows[2].cells[0].innerHTML = this.combs;
if(this.bTop) 
outButton.classList.add("Dtop");  
if (this.bRight) {
         outButton.classList.add("Dright");
       }else  outButton.classList.add("Opright");
      if (this.bLeft) {
         outButton.classList.add("Dleft");
       }else  outButton.classList.add("Opleft");
       if (this.bBottom) {
        outButton.classList.add("Dbottom");
       }else  outButton.classList.add("Opbottom");
}//end function displayGridObj

 
initializeGridObj(){
this.val = 0;
this.groupIndex =-999;
this.groupVal=-1;
this.bTop = false ;
this.bRight = false ;
this.bBottom = false ;
this.bLeft = false ;
this.combs = "";
this.valErr = false;
this.clueErr =false;
this.DispReady = false;
return;
 }


}// end of class GridObj






function GroupIndexAssignGrid(GroupArr, GridArr){
for (let z =0; z <GroupArr.length ; z++){
for (let i =0; i <GroupArr[z].GrpIndedArray.length ; i++){
var posxy = GroupArr[z].GrpIndedArray[i];
var y = posxy % 10;
var x = Math.floor(posxy / 10);
GridArr[y-1][x-1].groupIndex  = z;
if (i==0){
GridArr[y-1][x-1].groupVal=  GroupArr[z].GrpVal ;
}
}
}
}

function ResolveBorders(GridArr){
for (let  j= 0 ; j < 9; j++){
  for(let i =0; i<9 ;i++){
    //
    if((i==0)||(GridArr[j][i].groupIndex!=GridArr[j][i-1].groupIndex))
       GridArr[j][i].bLeft  = true;
    if((i==8)||(GridArr[j][i].groupIndex!=GridArr[j][i+1].groupIndex))
       GridArr[j][i].bRight   = true;
    if((j==0)||(GridArr[j][i].groupIndex!=GridArr[j-1][i].groupIndex))
       GridArr[j][i].bTop = true;
    if((j==8)||(GridArr[j][i].groupIndex!=GridArr[j+1][i].groupIndex))
       GridArr[j][i].bBottom = true;
   //    console.log(GridArr[j][i].groupIndex);
   }// for i
}// for j

}// end fn ResolveBorders




function RecCell(LoadData, KSudGrps) {
var totalFoundElements = 0;
var GroupArr = LoadData.split("}");
for (let z =0; z <GroupArr.length-1 ; z++){
var GrParams = GroupArr[z].split("{");
var indices = GrParams[1].split(",");
var GrValStr = GrParams[0].split(":");
var GrVal =0;

if (GrValStr.length > 1){
  GrVal = parseInt(GrValStr[1]);
} else {
  GrVal= parseInt(GrValStr[0]) }

var IntCoordArr = [];
   for (let i = 0; i < indices.length ; i++){
   IntCoordArr.push(parseInt(indices[i])) ;
   totalFoundElements++;
   }

var myObj = new GrpObj(GrVal, IntCoordArr);
KSudGrps.push(myObj);
newBoard.KSudGrps.push(myObj);

}
console.log("total Found Elements ="+totalFoundElements);
console.log(KSudGrps);

}

function DrawQuads(){
//var canvas = document.getElementById('myCanvas');
//if (canvas.getContext) {
//var ctx = canvas.getContext('2d');
if(ctx){
ctx.setLineDash([1, 1]);
ctx.strokeStyle = "black";
ctx.lineWidth =4;
ctx.fillStyle = "green"
var widthBox =  canvas.width/3;
var heightBox = canvas.height/3;

for (let y =0; y <3; y++){
for (let x =0; x <3; x++){
ctx.strokeRect(x*widthBox , y*heightBox, widthBox , heightBox);
}
}
}// endof  if (canvas
}// endof function DrawQuads


function LoadGame(InData, KSudGrps, KSudGrid ){
//alert("Arrived at LoadGame");
// KSudGrps= [];
newBoard.initializeBoard();
RecCell(InData,  KSudGrps);
GroupIndexAssignGrid(KSudGrps, KSudGrid);
ResolveBorders(KSudGrid);
for (let  j= 0 ; j < 9; j++){
for(let i =0; i<9 ;i++){
//newBoard.KSudGrid[j][i].displayGridObj();
newBoard.KSudGrid[j][i].displayCanvasGridObj();
}
}
newBoard.RenderDisplay(newBoard);
}





function LoadGameFile(KSudGrps, KSudGrid){
     //alert("Arrived at this LoadGameFile will add more"); 
   let fr = new FileReader();
/*
                fr.onload = function () {
                   let strData = fr.result;
	        //   let Groups = strData.substring(strData.indexOf("Groups"), strData.indexOf("UndoMark"));
                   //string ops to narrow down the groups only to pass as first paramater
                   LoadGame(strData, KSudGrps, KSudGrid);
                }
 */
//alert("reached the end plus");
                fr.readAsText("LinksGit.txt"); //this.files[0]); 
//alert("Past the read as text func");


}

/*
function LoadGame(InData, KSudGrps, KSudGrid ){
KSudGrps= [];
newBoard.initializeBoard();
RecCell(InData,  KSudGrps);
GroupIndexAssignGrid(KSudGrps, KSudGrid);
ResolveBorders(KSudGrid);
for (let  j= 0 ; j < 9; j++){
for(let i =0; i<9 ;i++){
//newBoard.KSudGrid[j][i].displayGridObj();
newBoard.KSudGrid[j][i].displayCanvasGridObj();
}
}






newBoard.RenderDisplay(newBoard);
//displayCanvasGridObj();

var outDisp =  document.getElementById("my2Table");
newBoard.OutDisplay =outDisp ;
newBoard.Display =outDisp ;


DrawQuads();
} // eofn LoadGame

*/


function ToggleBordersSel(ID)
{
//var myBut = document.getElementById("ToolDigBtn10");
var myBut = document.getElementById(ID);
myBut.classList.toggle("toolButtonSelected");
}



function ToolCombToggle(strID, ev){
this.bCombs = ! this.bCombs;

var myBut = document.getElementById("ToolDigBtn10");
//if(this.bCombs)
myBut.classList.toggle("toolButtonSelected");
//else
//myBut.classList.add("toolButtnUnSel");
}

function ToolDigButtonClick(strID, ev){
var lastChar = strID[strID.length-1];
var curdigit = parseInt(  lastChar );
var strOldOff  = strID;
strOldOff[strOldOff.length-1]=newBoard.CurrentDigit;
//ToggleBordersSel(strOldOff);

if(newBoard.CurrentDigit>=0)
ToggleBordersSel("ToolDigBtn"+ newBoard.CurrentDigit);

if( newBoard.CurrentDigit != curdigit ){

newBoard.SetCurDigit(curdigit);

ToggleBordersSel(strID);
}
}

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



class KSudBoard {

constructor(DataSrc, OutTab){
this.ValidEntryCount = 0;
this.GameOver = false;
this.bGroupsEnables = false;   // need to be unpdated to true when loading Killer is done
this.InData = DataSrc;
this.OutDisplay = OutTab ;
this.BsizeX = 9;
this.BsizeY = 9;
this.KSudGrid = [];
this.KSudGrps = [];
this.Display  = OutTab;
this.CurrentDigit = -1;   // not yet valid number
this.bCombs = false ;
this.EnterTotal = 0;
this.CorrectTotal = 0;
this.clockInterval = null;

//board initialize 

for (let j=0; j<9; j++){
var cellcol = [];
for (let i=0; i<9 ; i++){
var newGridObj = new GridObj(j, i);
newGridObj.x = i ;
newGridObj.y = j ;
cellcol.push(newGridObj);
}
this.KSudGrid.push(cellcol);
}
//initializeTable(this.OutDisplay, this.KSudGrid, this.BsizeX, this.BsizeY);   // 
var outDisp2 =  document.getElementById("my2Table");

//initializeTable(outDisp2, this.KSudGrid, this.BsizeX, this.BsizeY);

DrawQuads();

//initializeGrid(this.OutDisplay);

//initializeGrid(outDisp2);



 var Tooltable = document.getElementById("myTools");
  var trs = Tooltable.getElementsByTagName("tr");
 var tds = document.getElementsByTagName("td");

for (let j = 0 ; j <= 10 ; j++){
var DigitBtns = [];
        DigitBtns[j] = document.createElement("button");
        DigitBtns[j].width = 30;
        DigitBtns[j].height = 30;
        DigitBtns[j].innerHTML =j;
        DigitBtns[j].id = "ToolDigBtn" + (j) ;
        if(j == 0 )  DigitBtns[j].innerHTML = "Del" ;
        if(j != 10 ) DigitBtns[j].addEventListener('click', ToolDigButtonClick.bind(this,  DigitBtns[j].id));
        if(j == 10 ){
         DigitBtns[j].innerHTML = "Combs" ;
        DigitBtns[j].addEventListener('click', ToolCombToggle.bind(this,  DigitBtns[j].id));
         }
       Tooltable.rows[0].cells[0].appendChild(DigitBtns[j]);
       tds[0].appendChild(DigitBtns[j]);
}

var br= 1;
//this.RenderDisplay(newBoard);
} //end of constructor KSudBoard



 initializeToolBar()
{
 var Tooltable = document.getElementById("myTools");
 var trs = Tooltable.getElementsByTagName("tr");
var tds = document.getElementsByTagName("td");



for (let j = 0 ; j <= 9 ; j++){
var DigitBtns = [];
     
   DigitBtns[j] = document.createElement("button");
   DigitBtns[j].width = 40;     
   DigitBtns[j].height = 40;    
//   DigitBtns[j].innerHTML =j;
   DigitBtns[j].id = "ToolDigBtn" + (j) ;
    DigitBtns[j].addEventListener('click', ToolDigButtonClick.bind(this,  DigitBtns[j].id));
//     Tooltable.row[0].cell[0].appendChild(DigitBtns[j]); 
     tds[0].appendChild(DigitBtns[j]);
}
}//end of initialize toolbar


isValidHorizontal(CurDigit, x, y){
var validState = true ;
for (let i=0; i<9; i++){
if((this.KSudGrid[i][y].val ==CurDigit)&(i!=x)){
 validState = false;
this.KSudGrid[i][y].valErr=true;
}
}
this.KSudGrid[x][y].valErr= !validState;
return (validState);
} // eofn isValidHorizontal

isValidVirt(CurDigit, x, y){
var validState = true ;
for (let j=0; j<9; j++){
if((this.KSudGrid[x][j].val ==CurDigit)&(j!=y)){ validState = false;
this.KSudGrid[x][j].valErr=true;
}
}

this.KSudGrid[x][y].valErr= !validState;
return (validState);
}// eon isValidVirt


CheckValidEntry(CurDigit, x, y){
var entryIsValid = this.isValidVirt(CurDigit, x, y) && this.isValidHorizontal(CurDigit, x, y);
return (true);
}

isThereVHMatch(CurDig, x, y){
var Match = false;
for(let i=0; i<9; i++ )
{
  if((this.KSudGrid[x][i].val ==CurDig)&&(i!=y))
     Match = true;
  if((this.KSudGrid[i][y].val ==CurDig)&&(i!=x))
     Match = true;
}

return(Match);
}

clearAllBoardValueErrorFlags(){
for (let j=0; j<9; j++){
for (let i=0; i<9 ; i++){
this.KSudGrid[i][j].valErr= false;
}// end for i
}  // end for j

}//endof clearAllBoardValueErrorFlags()

getXY(Sec){
var x = Sec %3;
var  y= Math.trunc(Sec /3);
var retArray=[];

retArray.push(x);
retArray.push(y);

return(retArray); 
}


updateSectorCollisions(){
for (let sec=0; sec<9; sec++){

var SecCoords = this.getXY(sec);
//console.log("x="+SecCoords[0] + "  y="+SecCoords[1]  );
for (let digit =1; digit<=9 ; digit++){
var ArrSecColls = [];
for (let GrdInd=0; GrdInd<9; GrdInd++){
var Coords = this.getXY(GrdInd);
var x = SecCoords[0]*3  + Coords[0];
var y = SecCoords[1]*3  + Coords[1];
if (this.KSudGrid[x][y].val==digit ){
var BCoords =[ x, y];
ArrSecColls.push(BCoords) ;
}

//if (sec == 8) console.log("x="+x + "  y="+ y  );
if(ArrSecColls.length >1){
  for (let k = 0; k < ArrSecColls.length; k++){
   this.KSudGrid[ArrSecColls[k][0]][ArrSecColls[k][1]].valErr= true;
 this.KSudGrid[ArrSecColls[k][0]][ArrSecColls[k][1]].DispReady = true;

 }
}
}
}
}
} //eoffnc  updateSectorCollisions


updateHVCollisionFlags(){


for (let j=0; j<9; j++){
for (let i=0; i<9 ; i++){
  if(this.KSudGrid[i][j].val >0){
  var ERRDig = this.isThereVHMatch(this.KSudGrid[i][j].val, i, j);
if(ERRDig && (this.KSudGrid[i][j].valErr==false)){
this.KSudGrid[i][j].valErr=true;
this.KSudGrid[i][j].DispReady=true;
}else{
  if((this.KSudGrid[i][j].valErr==true)&&(ERRDig==false)) {
   this.KSudGrid[i][j].valErr=false;
   this.KSudGrid[i][j].DispReady= true;
   }
}

}else{
  if((this.KSudGrid[i][j].val == 0) &&(this.KSudGrid[i][j].valErr == true)){
   this.KSudGrid[i][j].valErr = false;
   this.KSudGrid[i][j].DispReady = true
}

}

//this.KSudGrid[i][j].valErr= false;

}// end for i
}  // end for j

//alert("updateHVCollisionFlags found");
return;
} // endof updateHVCollisionFlags()


updateBoardValidFlags(){
this.clearAllBoardValueErrorFlags();

// for each Row cheak for duplicate digit entries
for (let j=0; j<9; j++){
for (let digit =1; digit<=9 ; digit++){
var ArrHline = [];
var ArrVline = [];
for (let i=0; i<9 ; i++){
if (this.KSudGrid[i][j].val==digit ) ArrHline.push(i) ;
if (this.KSudGrid[j][i].val==digit ) ArrVline.push(i) ;
}//end  i
if(ArrHline.length >1){
  for (let k = 0; k < ArrHline.length; k++){
   this.KSudGrid[ArrHline[k]][j].valErr= true;
   this.KSudGrid[ArrHline[k]][j].DispReady= true;
   }
}// end if ArrHline

if(ArrVline.length >1){
  for (let k = 0; k < ArrVline.length; k++){
   this.KSudGrid[j][ArrVline[k]].valErr= true;
   this.KSudGrid[j][ArrVline[k]].DispReady = true;
   }
}// end if ArrVline


}
} //end j


} //offnc   updateBoardValidFlags



UpdateGroupSumsErrors(GroupArr, GridArr){
for (let z =0; z <GroupArr.length ; z++){
var grpElementValSum =0;
var entryCount = 0;


 for (let i =0; i <GroupArr[z].GrpIndedArray.length ; i++){
var posxy = GroupArr[z].GrpIndedArray[i];
var y = posxy % 10;
var x = Math.floor(posxy / 10);
grpElementValSum += GridArr[y-1][x-1].val;
if(GridArr[y-1][x-1].val > 0) entryCount++;

}// endOf i

if( grpElementValSum >   GroupArr[z].GrpVal ) {
 GroupArr[z].clueErr = true;
 var gridInd = GroupArr[z].GrpIndedArray[0];
 var gridx = Math.floor(gridInd / 10);
 var gridy = gridInd % 10;
 newBoard.KSudGrid[gridy-1][gridx-1].clueErr = true;
newBoard.KSudGrid[gridy-1][gridx-1].DispReady = true;
GroupArr[z].displayGroupObj(GroupArr[z]);
}
else  {
if((grpElementValSum < GroupArr[z].GrpVal)&&
(entryCount==GroupArr[z].GrpIndedArray.length)){
 GroupArr[z].clueErr = true;
 var gridInd = GroupArr[z].GrpIndedArray[0];
 var gridx = Math.floor(gridInd / 10);
 var gridy = gridInd % 10;
 newBoard.KSudGrid[gridy-1][gridx-1].clueErr = true;
newBoard.KSudGrid[gridy-1][gridx-1].DispReady = true;
GroupArr[z].displayGroupObj(GroupArr[z]);
}else{

GroupArr[z].clueErr = false;
 var gridInd = GroupArr[z].GrpIndedArray[0];
 var gridx = Math.floor(gridInd / 10);
 var gridy = gridInd % 10;
if(newBoard.KSudGrid[gridy-1][gridx-1].clueErr == true){ 
newBoard.KSudGrid[gridy-1][gridx-1].clueErr = false;
newBoard.KSudGrid[gridy-1][gridx-1].DispReady = true;
}

}

}
}
}


isInValidSumGroup(x,y) {

}


NumberOfGridsEntered(){
var total =0;
for (let j=0; j<9; j++){
for (let i=0; i<9 ; i++){
   if (( this.KSudGrid[i][j].valErr == false)&&(this.KSudGrid[i][j].val>0)&&(this.KSudGrps[this.KSudGrid[i][j].groupIndex].clueErr==false))
    total++;
   }
}
return(total );
}


isAllEntriesValid(){
for (let j=0; j<9; j++){
for (let i=0; i<9 ; i++){
   if ( this.KSudGrid[i][j].valErr)
     return(false);
   }
}
return(true);
}






NextMove( j, i) {

var newEntry = this.CurrentDigit ;

if(this.CurrentDigit >=0){
     this.KSudGrid[i][j].val = this.CurrentDigit;
      this.KSudGrid[i][j].DispReady = true;
//   this.CheckValidEntry(newEntry, i, j); // if this check to add up correct entry count for game over 
 //  this.updateBoardValidFlags();
this.updateHVCollisionFlags();
this.updateSectorCollisions();
this.UpdateGroupSumsErrors(this.KSudGrps, this.KSudGrid);


   
if (this.isAllEntriesValid()) 
 this.ValidEntryCount++;
if (this.ValidEntryCount==81)
   this.GameOver = true;
//this.KSudGrid[i][j].val++;
//setTimeout(newBoard.RenderDisplay(newBoard), 100000);
//this.KSudGrid[i][j].displayCanvasGridObj();
newBoard.RenderDisplay(newBoard);

} else console.log("Error invalid toolbar option ");

//this.KSudGrid[i][j].displayCanvasGridObj();

}// eofn   3




SetCurDigit(val){
if ((val >=0) && (val <=9)){
 this.CurrentDigit = val;
var OutDig = document.getElementById( "CurDig" );
if (val ==0)
OutDig.innerHTML ="Del";
else 
OutDig.innerHTML = val ;
}
else alert("out of range curdigit attempt to = " + val);
}

RenderDisplay(Board)
{
for (let j=0; j<9; j++){
for (let i=0; i<9 ; i++){
//newBoard.KSudGrid[i][j].displayCanvasGridObj();
if(Board.KSudGrid[i][j].DispReady)
Board.KSudGrid[i][j].displayCanvasGridObj();
}// end for i
}// end for j

var enteredScore = Board.NumberOfGridsEntered();
//var enteredScore = this.NumberOfGridsEntered();

var OutDlg = document.getElementById( "status" );
if(enteredScore < 81)
OutDlg.innerHTML  = ""+enteredScore + " out of 81";
else
OutDlg.innerHTML  = "GAME OVER YOU WINNER";

//DrawQuads();

}//EofnRenderDisplay

initializeBoard(){
this.KSudGrps = [];
for (let j=0; j<9; j++){
for (let i=0; i<9 ; i++){
newBoard.KSudGrid[i][j].initializeGridObj();
}// end for i
}// end for j


}



}//end of class KSudBoard




var LoadData = 
/*"Groups:14{11,12}6{21,31}12{41,42,32}12{51,61,71}27{81,91,82,92}10{22,23}12{52,62}18{72,73,74}6{13,14}" +
   "14{33,43,53}14{63,64,54}8{83,84}9{93,94}14{24,34}22{44,45,55,65,66}14{15,25,35}15{75,85,95}12{16,17}9{26,27}" +
    "10{36,37,38}24{46,56,47}10{76,86}10{96,97}6{57,67,77}13{87,88}22{18,28,19,29}10{48,58}17{68,78,69}6{98,99}" +
    "20{39,49,59}9{79,89}";*/

"Groups:7{11,21}5{12,13}15{22,23}9{32,33}26{31,41,51,61}5{42,43}29{53,52,62,72}" +
"18{71,81,91,92}20{73,83,93,82}6{63,64,74}18{84,94,95}10{75,85}9{86,96}20{76,66,65}" + "8{54,55,56}16{34,44,45}13{24,14}17{15,16,26}10{25,35}18{36,46,47}20{17,27,37,28}" + "20{18,19,29,39}17{38,48,58,57}11{67,68}21{49,59,69,79}15{77,78}8{87,88}7{97,98}7{89,99}";


var newBoard ;
var canvas = null;
var ctx = null;
var timer = 0;







/*
function init()
{
  
console.log(" Good not Initialise is invoking instead of reboot main");
   window.onload = null ;
}
*/
function isvalidVirt(CurDigit, x, y){
var validState = true ;
for (let j=0; j<9; j++){
if((newBoard.KSudGrid[x][j].val ==CurDigit)&(j!=y)) validState = false;
}
return (validState);
}


function isvalidEntry(CurDigit, x, y){
return (true);
}


function getCursorPosition(canvas, event) {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
var j = Math. trunc(x / 55);
var i = Math. trunc(y / 55);
    console.log("x: " + x + " y: " + y+ "----"+ "i: " + i + "j: " + j);

newBoard.NextMove(j, i);

}  //endof getCursorPosition

// Function to format time as MM:SS
    function formatTime(seconds) {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
    }


function updateTimer()
{              
var timeDisp = document.getElementById("timer");
timer++;
//console.log("TIMER reached");
//if (timer <300) {
//alert("reached Timer");

timeDisp.innerHTML = formatTime(timer);
if(newBoard.GameOver) {
clearInterval(newBoard.clockInterval);
document.getElementById( "status" ).innerHTML = "Game Over in "+formatTime(timer)+ "You winner"; 
}
 // setTimeout(updateTimer, 1000);
//}
}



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
