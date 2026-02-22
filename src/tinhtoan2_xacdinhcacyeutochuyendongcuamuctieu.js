var _HTm, _Vm;
var _T0, _PTm0, _D0;
var _T1, _PTm1, _D1;
var _T2, _PTm2, _D2;
var _T3, _PTm3, _D3;

var canvas = document.getElementById('myCanvas');
    // Chọn đối tượng vẽ 2D
    var ctx = canvas.getContext('2d');
    let radius = canvas.width/2;
    ctx.translate(radius, radius);// dịch tâm
    //dấu cộng ở tâm
    ctx.beginPath();
    ctx.strokeStyle = 'rgb(4, 184, 43)';
    ctx.moveTo(0,radius/27);
    ctx.lineTo(0,-radius/27); 
    ctx.stroke();
    ctx.beginPath();
    ctx.strokeStyle = 'rgb(4, 184, 43)';
    ctx.moveTo(radius/27,0);
    ctx.lineTo(-radius/27,0); 
    ctx.stroke();

    //các đường tròn
    ctx.beginPath ();
    ctx.arc(0, 0, radius, 0, 2*Math.PI); // Tọa độ tâm (,), bán kính
    ctx.strokeStyle = 'rgb(4, 184, 43)'; // Màu của đường
    ctx.lineWidth = 0.5; //Độ rộng
    ctx.stroke();

    ctx.beginPath ();
    ctx.arc(0, 0, 5/10*radius, 0, 2*Math.PI); 
    ctx.lineWidth = 0.5; 
    ctx.stroke();

    ctx.beginPath ();
    ctx.arc(0, 0, 1/10*radius, 0, 2*Math.PI); 
    ctx.lineWidth = 0.5;
    ctx.stroke();

    ctx.beginPath ();
    ctx.arc(0, 0, 9/10*radius, 0, 2*Math.PI); 
    ctx.setLineDash([2,3]);
    ctx.lineWidth = 0.5; 
    ctx.stroke();

    ctx.beginPath ();
    ctx.arc(0, 0, 8/10*radius, 0, 2*Math.PI); 
    ctx.lineWidth = 0.5; 
    ctx.stroke();

    ctx.beginPath ();
    ctx.arc(0, 0, 7/10*radius, 0, 2*Math.PI); 
    ctx.lineWidth = 0.5; 
    ctx.stroke();

    ctx.beginPath ();
    ctx.arc(0, 0, 6/10*radius, 0, 2*Math.PI); 
    ctx.lineWidth = 0.5; 
    ctx.stroke();

    ctx.beginPath ();
    ctx.arc(0, 0, 4/10*radius, 0, 2*Math.PI); 
    ctx.lineWidth = 0.5; 
    ctx.stroke();

    ctx.beginPath ();
    ctx.arc(0, 0, 3/10*radius, 0, 2*Math.PI); 
    ctx.lineWidth = 0.5; 
    ctx.stroke();

    ctx.beginPath ();
    ctx.arc(0, 0, 2/10*radius, 0, 2*Math.PI); 
    ctx.lineWidth = 0.5;
    ctx.stroke();
    //3 đường tròn ngoài
    ctx.getLineDash();
    ctx.beginPath ();
    ctx.arc(0, 0, 1/10*radius, 0, 2*Math.PI); 
    ctx.lineWidth = 0.5;
    ctx.stroke();
    ctx.getLineDash();
    ctx.beginPath ();
    ctx.arc(0, 0,radius + radius/10, 0, 2*Math.PI); 
    ctx.lineWidth = 0.5;
    ctx.stroke();
    ctx.getLineDash();
    ctx.beginPath ();
    ctx.arc(0, 0,radius + radius/5, 0, 2*Math.PI); 
    ctx.lineWidth = 0.5;
    ctx.stroke();
    ctx.getLineDash();
    ctx.beginPath ();
    ctx.arc(0, 0,radius + 3*radius/10, 0, 2*Math.PI); 
    ctx.lineWidth = 0.5;
    ctx.stroke();
    // 4 đường vuông góc
    ctx.beginPath();
    ctx.moveTo(0,radius/10);
    ctx.lineTo(0, radius); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(radius/10,0);
    ctx.lineTo(radius, 0); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-radius/10,0);
    ctx.lineTo(-radius,0); 
    ctx.stroke();  
    ctx.beginPath();
    ctx.moveTo(0,-radius/10);
    ctx.lineTo(0,-radius); 
    ctx.stroke();
    
    //góc dưới phải
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(Math.PI/18),radius/10*Math.sin(Math.PI/18));
    ctx.lineTo(radius, radius*Math.tan(Math.PI/18)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(Math.PI/9),radius/10*Math.sin(Math.PI/9));
    ctx.lineTo(radius, radius*Math.tan(Math.PI/9)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(Math.PI/6),radius/10*Math.sin(Math.PI/6));
    ctx.lineTo(radius,radius*Math.tan(Math.PI/6)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(2*Math.PI/9),radius/10*Math.sin(2*Math.PI/9));
    ctx.lineTo(radius,radius*Math.tan(2*Math.PI/9)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(5*Math.PI/18),radius/10*Math.sin(5*Math.PI/18));
    ctx.lineTo(radius,radius*Math.tan(5*Math.PI/18)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(Math.PI/3),radius/10*Math.sin(Math.PI/3));
    ctx.lineTo(radius,radius*Math.tan(Math.PI/3)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(7*Math.PI/18),radius/10*Math.sin(7*Math.PI/18));
    ctx.lineTo(radius,radius*Math.tan(7*Math.PI/18)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(4*Math.PI/9),radius/10*Math.sin(4*Math.PI/9));
    ctx.lineTo(radius,radius*Math.tan(4*Math.PI/9)); 
    ctx.stroke();  
    //góc trên phải
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(Math.PI/18),-radius/10*Math.sin(Math.PI/18));
    ctx.lineTo(radius, -radius*Math.tan(Math.PI/18)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(Math.PI/9),-radius/10*Math.sin(Math.PI/9));
    ctx.lineTo(radius, -radius*Math.tan(Math.PI/9)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(Math.PI/6),-radius/10*Math.sin(Math.PI/6));
    ctx.lineTo(radius,-radius*Math.tan(Math.PI/6)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(2*Math.PI/9),-radius/10*Math.sin(2*Math.PI/9));
    ctx.lineTo(radius,-radius*Math.tan(2*Math.PI/9)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(5*Math.PI/18),-radius/10*Math.sin(5*Math.PI/18));
    ctx.lineTo(radius,-radius*Math.tan(5*Math.PI/18)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(Math.PI/3),-radius/10*Math.sin(Math.PI/3));
    ctx.lineTo(radius,-radius*Math.tan(Math.PI/3)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(7*Math.PI/18),-radius/10*Math.sin(7*Math.PI/18));
    ctx.lineTo(radius,-radius*Math.tan(7*Math.PI/18)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(4*Math.PI/9),-radius/10*Math.sin(4*Math.PI/9));
    ctx.lineTo(radius,-radius*Math.tan(4*Math.PI/9)); 
    ctx.stroke();
    // góc trên trái
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(Math.PI/18),-radius/10*Math.sin(Math.PI/18));
    ctx.lineTo(-radius, -radius*Math.tan(Math.PI/18)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(Math.PI/9),-radius/10*Math.sin(Math.PI/9));
    ctx.lineTo(-radius, -radius*Math.tan(Math.PI/9)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(Math.PI/6),-radius/10*Math.sin(Math.PI/6));
    ctx.lineTo(-radius,-radius*Math.tan(Math.PI/6)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(2*Math.PI/9),-radius/10*Math.sin(2*Math.PI/9));
    ctx.lineTo(-radius,-radius*Math.tan(2*Math.PI/9)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(5*Math.PI/18),-radius/10*Math.sin(5*Math.PI/18));
    ctx.lineTo(-radius,-radius*Math.tan(5*Math.PI/18)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(Math.PI/3),-radius/10*Math.sin(Math.PI/3));
    ctx.lineTo(-radius,-radius*Math.tan(Math.PI/3)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(7*Math.PI/18),-radius/10*Math.sin(7*Math.PI/18));
    ctx.lineTo(-radius,-radius*Math.tan(7*Math.PI/18)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(4*Math.PI/9),-radius/10*Math.sin(4*Math.PI/9));
    ctx.lineTo(-radius,-radius*Math.tan(4*Math.PI/9)); 
    ctx.stroke(); 
    //góc dưới trái
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(Math.PI/18),radius/10*Math.sin(Math.PI/18));
    ctx.lineTo(-radius, radius*Math.tan(Math.PI/18)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(Math.PI/9),radius/10*Math.sin(Math.PI/9));
    ctx.lineTo(-radius, radius*Math.tan(Math.PI/9)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(Math.PI/6),radius/10*Math.sin(Math.PI/6));
    ctx.lineTo(-radius,radius*Math.tan(Math.PI/6)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(2*Math.PI/9),radius/10*Math.sin(2*Math.PI/9));
    ctx.lineTo(-radius,radius*Math.tan(2*Math.PI/9)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(5*Math.PI/18),radius/10*Math.sin(5*Math.PI/18));
    ctx.lineTo(-radius,radius*Math.tan(5*Math.PI/18)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(Math.PI/3),radius/10*Math.sin(Math.PI/3));
    ctx.lineTo(-radius,radius*Math.tan(Math.PI/3)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(7*Math.PI/18),radius/10*Math.sin(7*Math.PI/18));
    ctx.lineTo(-radius,radius*Math.tan(7*Math.PI/18)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(4*Math.PI/9),radius/10*Math.sin(4*Math.PI/9));
    ctx.lineTo(-radius,radius*Math.tan(4*Math.PI/9)); 
    ctx.stroke();
    //chia 5 độ góc dưới phải
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(5*Math.PI/180),radius/10*Math.sin(5*Math.PI/180));
    ctx.lineTo(radius, radius*Math.tan(5*Math.PI/180)); 
    ctx.setLineDash([10,radius/10]);// tạo nét đứt chia góc 5 độ
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(15*Math.PI/180),radius/10*Math.sin(15*Math.PI/180));
    ctx.lineTo(radius, radius*Math.tan(15*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(25*Math.PI/180),radius/10*Math.sin(25*Math.PI/180));
    ctx.lineTo(radius, radius*Math.tan(25*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(35*Math.PI/180),radius/10*Math.sin(35*Math.PI/180));
    ctx.lineTo(radius, radius*Math.tan(35*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(45*Math.PI/180),radius/10*Math.sin(45*Math.PI/180));
    ctx.lineTo(radius, radius*Math.tan(45*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(55*Math.PI/180),radius/10*Math.sin(55*Math.PI/180));
    ctx.lineTo(radius, radius*Math.tan(55*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(65*Math.PI/180),radius/10*Math.sin(65*Math.PI/180));
    ctx.lineTo(radius, radius*Math.tan(65*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(75*Math.PI/180),radius/10*Math.sin(75*Math.PI/180));
    ctx.lineTo(radius, radius*Math.tan(75*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(85*Math.PI/180),radius/10*Math.sin(85*Math.PI/180));
    ctx.lineTo(radius, radius*Math.tan(85*Math.PI/180)); 
    ctx.stroke();
    //chia 5 độ góc trên phải
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(5*Math.PI/180),-radius/10*Math.sin(5*Math.PI/180));
    ctx.lineTo(radius, -radius*Math.tan(5*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(15*Math.PI/180),-radius/10*Math.sin(15*Math.PI/180));
    ctx.lineTo(radius, -radius*Math.tan(15*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(25*Math.PI/180),-radius/10*Math.sin(25*Math.PI/180));
    ctx.lineTo(radius,-radius*Math.tan(25*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(35*Math.PI/180),-radius/10*Math.sin(35*Math.PI/180));
    ctx.lineTo(radius,-radius*Math.tan(35*Math.PI/180)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(45*Math.PI/180),-radius/10*Math.sin(45*Math.PI/180));
    ctx.lineTo(radius,-radius*Math.tan(45*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(55*Math.PI/180),-radius/10*Math.sin(55*Math.PI/180));
    ctx.lineTo(radius,-radius*Math.tan(55*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(65*Math.PI/180),-radius/10*Math.sin(65*Math.PI/180));
    ctx.lineTo(radius,-radius*Math.tan(65*Math.PI/180)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(75*Math.PI/180),-radius/10*Math.sin(75*Math.PI/180));
    ctx.lineTo(radius,-radius*Math.tan(75*Math.PI/180)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(radius/10*Math.cos(85*Math.PI/180),-radius/10*Math.sin(85*Math.PI/180));
    ctx.lineTo(radius,-radius*Math.tan(85*Math.PI/180)); 
    ctx.stroke();
    // chia 5 độ góc trên trái
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(5*Math.PI/180),-radius/10*Math.sin(5*Math.PI/180));
    ctx.lineTo(-radius, -radius*Math.tan(5*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(15*Math.PI/180),-radius/10*Math.sin(15*Math.PI/180));
    ctx.lineTo(-radius, -radius*Math.tan(15*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(25*Math.PI/180),-radius/10*Math.sin(25*Math.PI/180));
    ctx.lineTo(-radius,-radius*Math.tan(25*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(35*Math.PI/180),-radius/10*Math.sin(35*Math.PI/180));
    ctx.lineTo(-radius,-radius*Math.tan(35*Math.PI/180)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(45*Math.PI/180),-radius/10*Math.sin(45*Math.PI/180));
    ctx.lineTo(-radius,-radius*Math.tan(45*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(55*Math.PI/180),-radius/10*Math.sin(55*Math.PI/180));
    ctx.lineTo(-radius,-radius*Math.tan(55*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(65*Math.PI/180),-radius/10*Math.sin(65*Math.PI/180));
    ctx.lineTo(-radius,-radius*Math.tan(65*Math.PI/180)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(75*Math.PI/180),-radius/10*Math.sin(75*Math.PI/180));
    ctx.lineTo(-radius,-radius*Math.tan(75*Math.PI/180)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(85*Math.PI/180),-radius/10*Math.sin(85*Math.PI/180));
    ctx.lineTo(-radius,-radius*Math.tan(85*Math.PI/180)); 
    ctx.stroke();  
    //chia 5 độ góc dưới trái
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(5*Math.PI/180),radius/10*Math.sin(5*Math.PI/180));
    ctx.lineTo(-radius, radius*Math.tan(5*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(15*Math.PI/180),radius/10*Math.sin(15*Math.PI/180));
    ctx.lineTo(-radius, radius*Math.tan(15*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(25*Math.PI/180),radius/10*Math.sin(25*Math.PI/180));
    ctx.lineTo(-radius,radius*Math.tan(25*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(35*Math.PI/180),radius/10*Math.sin(35*Math.PI/180));
    ctx.lineTo(-radius,radius*Math.tan(35*Math.PI/180)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(45*Math.PI/180),radius/10*Math.sin(45*Math.PI/180));
    ctx.lineTo(-radius,radius*Math.tan(45*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(55*Math.PI/180),radius/10*Math.sin(55*Math.PI/180));
    ctx.lineTo(-radius,radius*Math.tan(55*Math.PI/180)); 
    ctx.stroke(); 
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(65*Math.PI/180),radius/10*Math.sin(65*Math.PI/180));
    ctx.lineTo(-radius,radius*Math.tan(65*Math.PI/180)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(75*Math.PI/180),radius/10*Math.sin(75*Math.PI/180));
    ctx.lineTo(-radius,radius*Math.tan(75*Math.PI/180)); 
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-radius/10*Math.cos(85*Math.PI/180),radius/10*Math.sin(85*Math.PI/180));
    ctx.lineTo(-radius,radius*Math.tan(85*Math.PI/180)); 
    ctx.stroke();
    //điền số 2 --> 9
    ctx.font = '5pt Arial';
    ctx.fillStyle = 'green';
    ctx.fillText("2", 2*radius/10+2,-2);
    ctx.fillText("3", 3*radius/10+2,-2);
    ctx.fillText("4", 4*radius/10+2,-2);
    ctx.fillText("5", 5*radius/10+2,-2);
    ctx.fillText("6", 6*radius/10+2,-2);
    ctx.fillText("7", 7*radius/10+2,-2);
    ctx.fillText("8", 8*radius/10+2,-2);
    ctx.fillText("9", 9*radius/10+2,-2);
    ctx.fillText("2", -radius/5-6,6);
    ctx.fillText("3", -3*radius/10-6,6);
    ctx.fillText("4", -4*radius/10-6,6);
    ctx.fillText("5", -5*radius/10-6,6);
    ctx.fillText("6", -6*radius/10-6,6);
    ctx.fillText("7", -7*radius/10-6,6);
    ctx.fillText("8", -8*radius/10-6,6);
    ctx.fillText("9", -9*radius/10-6,6);
    ctx.fillText("2", 2, 2*radius/10+6);
    ctx.fillText("3", 2, 3*radius/10+6);
    ctx.fillText("4", 2, 4*radius/10+6);
    ctx.fillText("5", 2, 5*radius/10+6);
    ctx.fillText("6", 2, 6*radius/10+6);
    ctx.fillText("7", 2, 7*radius/10+6);
    ctx.fillText("8", 2, 8*radius/10+6);
    ctx.fillText("9", 2, 9*radius/10+6);
    ctx.fillText("2", -5, -2*radius/10-2);
    ctx.fillText("3", -5, -3*radius/10-2);
    ctx.fillText("4", -5, -4*radius/10-2);
    ctx.fillText("5", -5, -5*radius/10-2);
    ctx.fillText("6", -5, -6*radius/10-2);
    ctx.fillText("7", -5, -7*radius/10-2);
    ctx.fillText("8", -5, -8*radius/10-2);
    ctx.fillText("9", -5, -9*radius/10-2);
    //Số đo góc trên vòng
    ctx.font = '6pt Arial';
    ctx.fillStyle = 'rgb(5, 168, 40)';
    ctx.fillText("180", -6, -radius+8);
    ctx.fillText("0", -2, radius-4);
    ctx.translate (-radius,0);
    ctx.rotate (3*Math.PI/2);
    ctx.fillText("90", -4,8);
    ctx.rotate (-3*Math.PI/2);
    ctx.translate (2*radius,0);
    ctx.rotate (Math.PI/2);
    ctx.fillText("270", -6,8);
    ctx.rotate (-Math.PI/2);
    ctx.translate (-radius,0);
    //số đo góc vòng trên phải
    ctx.translate (radius*Math.cos(Math.PI/18), -radius*Math.sin(Math.PI/18));
    ctx.rotate(8*Math.PI/18);
    ctx.fillText("260",-6,7);
    ctx.fillText("80",-4,-3);
    ctx.rotate(-8*Math.PI/18);
    ctx.translate (-radius*Math.cos(Math.PI/18), radius*Math.sin(Math.PI/18));
    ctx.translate (radius*Math.cos(2*Math.PI/18), -radius*Math.sin(2*Math.PI/18));
    ctx.rotate(7*Math.PI/18);
    ctx.fillText("250",-6,7);
    ctx.fillText("70",-4,-3);
    ctx.rotate(-7*Math.PI/18);
    ctx.translate (-radius*Math.cos(2*Math.PI/18), radius*Math.sin(2*Math.PI/18));
    ctx.translate (radius*Math.cos(3*Math.PI/18), -radius*Math.sin(3*Math.PI/18));
    ctx.rotate(6*Math.PI/18);
    ctx.fillText("240",-6,7);
    ctx.fillText("60",-4,-3);
    ctx.rotate(-6*Math.PI/18);
    ctx.translate (-radius*Math.cos(3*Math.PI/18), radius*Math.sin(3*Math.PI/18));
    ctx.translate (radius*Math.cos(4*Math.PI/18), -radius*Math.sin(4*Math.PI/18));
    ctx.rotate(5*Math.PI/18);
    ctx.fillText("230",-6,7);
    ctx.fillText("50",-4,-3);
    ctx.rotate(-5*Math.PI/18);
    ctx.translate (-radius*Math.cos(4*Math.PI/18), radius*Math.sin(4*Math.PI/18));
    ctx.translate (radius*Math.cos(5*Math.PI/18), -radius*Math.sin(5*Math.PI/18));
    ctx.rotate(4*Math.PI/18);
    ctx.fillText("220",-6,7);
    ctx.fillText("40",-4,-3);
    ctx.rotate(-4*Math.PI/18);
    ctx.translate (-radius*Math.cos(5*Math.PI/18), radius*Math.sin(5*Math.PI/18));
    ctx.translate (radius*Math.cos(6*Math.PI/18), -radius*Math.sin(6*Math.PI/18));
    ctx.rotate(3*Math.PI/18);
    ctx.fillText("210",-6,7);
    ctx.fillText("30",-4,-3);
    ctx.rotate(-3*Math.PI/18);
    ctx.translate (-radius*Math.cos(6*Math.PI/18), radius*Math.sin(6*Math.PI/18));
    ctx.translate (radius*Math.cos(7*Math.PI/18), -radius*Math.sin(7*Math.PI/18));
    ctx.rotate(2*Math.PI/18);
    ctx.fillText("200",-6,7);
    ctx.fillText("20",-4,-3);
    ctx.rotate(-2*Math.PI/18);
    ctx.translate (-radius*Math.cos(7*Math.PI/18), radius*Math.sin(7*Math.PI/18));
    ctx.translate (radius*Math.cos(8*Math.PI/18), -radius*Math.sin(8*Math.PI/18));
    ctx.rotate(Math.PI/18);
    ctx.fillText("190",-6,7);
    ctx.fillText("10",-4,-3);
    ctx.rotate(-Math.PI/18);
    ctx.translate (-radius*Math.cos(8*Math.PI/18), radius*Math.sin(8*Math.PI/18));
    //số đo góc vòng trên trái
    ctx.translate (-radius*Math.cos(Math.PI/18), -radius*Math.sin(Math.PI/18));
    ctx.rotate(-8*Math.PI/18);
    ctx.fillText("100",-6,7);
    ctx.fillText("280",-6,-3);
    ctx.rotate(8*Math.PI/18);
    ctx.translate (radius*Math.cos(Math.PI/18), radius*Math.sin(Math.PI/18));
    ctx.translate (-radius*Math.cos(2*Math.PI/18), -radius*Math.sin(2*Math.PI/18));
    ctx.rotate(-7*Math.PI/18);
    ctx.fillText("110",-6,7);
    ctx.fillText("290",-6,-3);
    ctx.rotate(7*Math.PI/18);
    ctx.translate (radius*Math.cos(2*Math.PI/18), radius*Math.sin(2*Math.PI/18));
    ctx.translate (-radius*Math.cos(3*Math.PI/18), -radius*Math.sin(3*Math.PI/18));
    ctx.rotate(-6*Math.PI/18);
    ctx.fillText("120",-6,7);
    ctx.fillText("300",-6,-3);
    ctx.rotate(6*Math.PI/18);
    ctx.translate (radius*Math.cos(3*Math.PI/18), radius*Math.sin(3*Math.PI/18));
    ctx.translate (-radius*Math.cos(4*Math.PI/18), -radius*Math.sin(4*Math.PI/18));
    ctx.rotate(-5*Math.PI/18);
    ctx.fillText("130",-6,7);
    ctx.fillText("310",-6,-3);
    ctx.rotate(5*Math.PI/18);
    ctx.translate (radius*Math.cos(4*Math.PI/18), radius*Math.sin(4*Math.PI/18));
    ctx.translate (-radius*Math.cos(5*Math.PI/18), -radius*Math.sin(5*Math.PI/18));
    ctx.rotate(-4*Math.PI/18);
    ctx.fillText("140",-6,7);
    ctx.fillText("320",-6,-3);
    ctx.rotate(4*Math.PI/18);
    ctx.translate (radius*Math.cos(5*Math.PI/18), radius*Math.sin(5*Math.PI/18));
    ctx.translate (-radius*Math.cos(6*Math.PI/18), -radius*Math.sin(6*Math.PI/18));
    ctx.rotate(-3*Math.PI/18);
    ctx.fillText("150",-6,7);
    ctx.fillText("330",-6,-3);
    ctx.rotate(3*Math.PI/18);
    ctx.translate (radius*Math.cos(6*Math.PI/18), radius*Math.sin(6*Math.PI/18));
    ctx.translate (-radius*Math.cos(7*Math.PI/18), -radius*Math.sin(7*Math.PI/18));
    ctx.rotate(-2*Math.PI/18);
    ctx.fillText("160",-6,7);
    ctx.fillText("340",-6,-3);
    ctx.rotate(2*Math.PI/18);
    ctx.translate (radius*Math.cos(7*Math.PI/18), radius*Math.sin(7*Math.PI/18));
    ctx.translate (-radius*Math.cos(8*Math.PI/18), -radius*Math.sin(8*Math.PI/18));
    ctx.rotate(-Math.PI/18);
    ctx.fillText("170",-6,7);
    ctx.fillText("350",-6,-3);
    ctx.rotate(Math.PI/18);
    ctx.translate (radius*Math.cos(8*Math.PI/18), radius*Math.sin(8*Math.PI/18));
    //số đo góc vòng dưới phải
    ctx.translate (radius*Math.cos(Math.PI/18), radius*Math.sin(Math.PI/18));
    ctx.rotate(-8*Math.PI/18);
    ctx.fillText("280",-7,-3);
    ctx.fillText("100",-7,7);
    ctx.rotate(8*Math.PI/18);
    ctx.translate (-radius*Math.cos(Math.PI/18),-radius*Math.sin(Math.PI/18));
    ctx.translate (radius*Math.cos(2*Math.PI/18), radius*Math.sin(2*Math.PI/18));
    ctx.rotate(-7*Math.PI/18);
    ctx.fillText("290",-7,-3);
    ctx.fillText("110",-7,7);
    ctx.rotate(7*Math.PI/18);
    ctx.translate (-radius*Math.cos(2*Math.PI/18),-radius*Math.sin(2*Math.PI/18));
    ctx.translate (radius*Math.cos(3*Math.PI/18), radius*Math.sin(3*Math.PI/18));
    ctx.rotate(-6*Math.PI/18);
    ctx.fillText("300",-7,-3);
    ctx.fillText("120",-7,7);
    ctx.rotate(6*Math.PI/18);
    ctx.translate (-radius*Math.cos(3*Math.PI/18),-radius*Math.sin(3*Math.PI/18));
    ctx.translate (radius*Math.cos(4*Math.PI/18), radius*Math.sin(4*Math.PI/18));
    ctx.rotate(-5*Math.PI/18);
    ctx.fillText("310",-7,-3);
    ctx.fillText("130",-7,7);
    ctx.rotate(5*Math.PI/18);
    ctx.translate (-radius*Math.cos(4*Math.PI/18),-radius*Math.sin(4*Math.PI/18));
    ctx.translate (radius*Math.cos(5*Math.PI/18), radius*Math.sin(5*Math.PI/18));
    ctx.rotate(-4*Math.PI/18);
    ctx.fillText("320",-7,-3);
    ctx.fillText("140",-7,7);
    ctx.rotate(4*Math.PI/18);
    ctx.translate (-radius*Math.cos(5*Math.PI/18),-radius*Math.sin(5*Math.PI/18));
    ctx.translate (radius*Math.cos(6*Math.PI/18), radius*Math.sin(6*Math.PI/18));
    ctx.rotate(-3*Math.PI/18);
    ctx.fillText("330",-7,-3);
    ctx.fillText("150",-7,7);
    ctx.rotate(3*Math.PI/18);
    ctx.translate (-radius*Math.cos(6*Math.PI/18),-radius*Math.sin(6*Math.PI/18));
    ctx.translate (radius*Math.cos(7*Math.PI/18), radius*Math.sin(7*Math.PI/18));
    ctx.rotate(-2*Math.PI/18);
    ctx.fillText("340",-7,-3);
    ctx.fillText("160",-7,7);
    ctx.rotate(2*Math.PI/18);
    ctx.translate (-radius*Math.cos(7*Math.PI/18),-radius*Math.sin(7*Math.PI/18));
    ctx.translate (radius*Math.cos(8*Math.PI/18), radius*Math.sin(8*Math.PI/18));
    ctx.rotate(-Math.PI/18);
    ctx.fillText("350",-7,-3);
    ctx.fillText("170",-7,7);
    ctx.rotate(Math.PI/18);
    ctx.translate (-radius*Math.cos(8*Math.PI/18),-radius*Math.sin(8*Math.PI/18));
    // số đo góc vòng dưới trái
    ctx.translate (-radius*Math.cos(Math.PI/18), radius*Math.sin(Math.PI/18));
    ctx.rotate(8*Math.PI/18);
    ctx.fillText("80",-4,-3);
    ctx.fillText("260",-7,7);
    ctx.rotate(-8*Math.PI/18);
    ctx.translate (radius*Math.cos(Math.PI/18),-radius*Math.sin(Math.PI/18));
    ctx.translate (-radius*Math.cos(2*Math.PI/18), radius*Math.sin(2*Math.PI/18));
    ctx.rotate(7*Math.PI/18);
    ctx.fillText("70",-4,-3);
    ctx.fillText("250",-7,7);
    ctx.rotate(-7*Math.PI/18);
    ctx.translate (radius*Math.cos(2*Math.PI/18),-radius*Math.sin(2*Math.PI/18));
    ctx.translate (-radius*Math.cos(3*Math.PI/18), radius*Math.sin(3*Math.PI/18));
    ctx.rotate(6*Math.PI/18);
    ctx.fillText("60",-4,-3);
    ctx.fillText("240",-7,7);
    ctx.rotate(-6*Math.PI/18);
    ctx.translate (radius*Math.cos(3*Math.PI/18),-radius*Math.sin(3*Math.PI/18));
    ctx.translate (-radius*Math.cos(4*Math.PI/18), radius*Math.sin(4*Math.PI/18));
    ctx.rotate(5*Math.PI/18);
    ctx.fillText("50",-4,-3);
    ctx.fillText("230",-7,7);
    ctx.rotate(-5*Math.PI/18);
    ctx.translate (radius*Math.cos(4*Math.PI/18),-radius*Math.sin(4*Math.PI/18));
    ctx.translate (-radius*Math.cos(5*Math.PI/18), radius*Math.sin(5*Math.PI/18));
    ctx.rotate(4*Math.PI/18);
    ctx.fillText("40",-4,-3);
    ctx.fillText("220",-7,7);
    ctx.rotate(-4*Math.PI/18);
    ctx.translate (radius*Math.cos(5*Math.PI/18),-radius*Math.sin(5*Math.PI/18));
    ctx.translate (-radius*Math.cos(6*Math.PI/18), radius*Math.sin(6*Math.PI/18));
    ctx.rotate(3*Math.PI/18);
    ctx.fillText("30",-4,-3);
    ctx.fillText("210",-7,7);
    ctx.rotate(-3*Math.PI/18);
    ctx.translate (radius*Math.cos(6*Math.PI/18),-radius*Math.sin(6*Math.PI/18));
    ctx.translate (-radius*Math.cos(7*Math.PI/18), radius*Math.sin(7*Math.PI/18));
    ctx.rotate(2*Math.PI/18);
    ctx.fillText("20",-4,-3);
    ctx.fillText("200",-7,7);
    ctx.rotate(-2*Math.PI/18);
    ctx.translate (radius*Math.cos(7*Math.PI/18),-radius*Math.sin(7*Math.PI/18));
    ctx.translate (-radius*Math.cos(8*Math.PI/18), radius*Math.sin(8*Math.PI/18));
    ctx.rotate(Math.PI/18);
    ctx.fillText("10",-4,-3);
    ctx.fillText("190",-7,7);
    ctx.rotate(-Math.PI/18);
    ctx.translate (radius*Math.cos(8*Math.PI/18),-radius*Math.sin(8*Math.PI/18));
    //Kết thúc vẽ lưới vận động
    ctx.rotate(Math.PI);//xoay trục
    ctx.setLineDash([0,0]);//bỏ nét đứt
                    
function validate() {
    // Khai báo
    _HTm = document.forms["input_form"]["_HTm"].value;
    _Vm = document.forms["input_form"]["_Vm"].value;
    _T0 = document.forms["input_form"]["_T0"].value;
    _PTm0 = document.forms["input_form"]["_PTm0"].value;
    _D0 = document.forms["input_form"]["_D0"].value;
    _T1 = document.forms["input_form"]["_T1"].value;
    _PTm1 = document.forms["input_form"]["_PTm1"].value;
    _D1 = document.forms["input_form"]["_D1"].value;
    _T2 = document.forms["input_form"]["_T2"].value;
    _PTm2 = document.forms["input_form"]["_PTm2"].value;
    _D2 = document.forms["input_form"]["_D2"].value;
    _T3 = document.forms["input_form"]["_T3"].value;
    _PTm3 = document.forms["input_form"]["_PTm3"].value;
    _D3 = document.forms["input_form"]["_D3"].value;
    
    //khoảng cách D (D*heso_kc)
    var heso_kc = radius/100;
    //Vận tốc (_Vm_doi*heso_v)
    var _Vm_doi = _Vm/6;
    var heso_v = radius/10;
    
    //GIẢI BÀI TOÁN XÁC ĐỊNH CÁC YẾU TỐ CHUYỂN ĐỘNG CỦA MỤC TIÊU/
    //Điều kiện của số liệu nhập vào
    if(0>_HTm||_HTm>360){
        alert ('Lỗi nhập số liệu: Hướng đi phải có giá trị từ: 0÷360 (độ)! (0≤HT≤360)');
    } else if(0>_PTm1||_PTm1>360 || 0>_PTm2||_PTm2>360 || 0>_PTm0|| _PTm0>360 || 0>_PTm3|| _PTm3>360){
        alert ('Lỗi nhập số liệu: Phương vị phải có giá trị từ: 0÷360 (độ)! (0≤PT≤360)');
    } else {
        //Tọa độ M0
        var x_M0 = _D0*heso_kc*Math.sin(_PTm0*Math.PI/180);
        var y_M0 = -_D0*heso_kc*Math.cos(_PTm0*Math.PI/180);
        ctx.beginPath();
        ctx.strokeStyle= 'red';
        ctx.arc(x_M0, y_M0, 3, 0, 2*Math.PI);
        ctx.lineWidth= 1;
        ctx.stroke();
        //Tọa độ M1*
        var x_M1 = _D1*heso_kc*Math.sin(_PTm1*Math.PI/180);
        var y_M1 = -_D1*heso_kc*Math.cos(_PTm1*Math.PI/180);
        ctx.beginPath();
        ctx.strokeStyle= 'red';
        ctx.arc(x_M1, y_M1, 3, 0, 2*Math.PI);
        ctx.lineWidth= 1;
        ctx.stroke();
        //Tọa độ M2*
        var x_M2 = _D2*heso_kc*Math.sin(_PTm2*Math.PI/180);
        var y_M2 = -_D2*heso_kc*Math.cos(_PTm2*Math.PI/180);
        ctx.beginPath();
        ctx.strokeStyle= 'red';
        ctx.arc(x_M2, y_M2, 3, 0, 2*Math.PI);
        ctx.lineWidth= 1;
        ctx.stroke();
        //Tọa độ M3*
        var x_M3 = _D3*heso_kc*Math.sin(_PTm3*Math.PI/180);
        var y_M3 = -_D3*heso_kc*Math.cos(_PTm3*Math.PI/180);
        ctx.beginPath();
        ctx.strokeStyle= 'red';
        ctx.arc(x_M3, y_M3, 3, 0, 2*Math.PI);
        ctx.lineWidth= 1;
        ctx.stroke(); 
        //Điểm b
        var x_b = -_Vm_doi*heso_v*Math.sin(_HTm*Math.PI/180);
        var y_b = _Vm_doi*heso_v*Math.cos(_HTm*Math.PI/180);
        ctx.beginPath();
        ctx.strokeStyle='red';
        ctx.moveTo(0,0);
        ctx.lineTo(x_b,y_b); 
        ctx.arc(x_b, y_b, 3, 0, 2*Math.PI);
        ctx.lineWidth= 1;
        ctx.stroke();
        //Tính MoM1'
        var x_M0M1 = x_M0-x_M1;
        var y_M0M1 = y_M0-y_M1;
        var _HTroM0M11 = Math.atan(x_M0M1/y_M0M1)*180/Math.PI;
        //Xét trường hợp đặc biệt hướng của MoM1' (Khi biết tọa độ 2 điểm)
        if (x_M0 <= x_M1 && y_M0 >= y_M1){
            var _HTroM0M12 = 180 - _HTroM0M11;
        }else if (x_M0 <= x_M1 && y_M0 <= y_M1) {
                var _HTroM0M12 = 360-_HTroM0M11;
        } else if (x_M0 >= x_M1 && y_M0 <= y_M1) {
            var _HTroM0M12 = -_HTroM0M11;
        } else if (x_M0 >= x_M1 && y_M0 >= y_M1) {
            var _HTroM0M12 = 180 -_HTroM0M11;
        }
        var lamtron_HTroM0M12 = parseFloat(_HTroM0M12); var _HTroM0M1 = Math.round(lamtron_HTroM0M12 * 10)/10;
        //Tính MoM2'
        var x_M0M2 = x_M0-x_M2;
        var y_M0M2 = y_M0-y_M2;
        var _HTroM0M21 = Math.atan(x_M0M2/y_M0M2)*180/Math.PI;
        //Xét trường hợp đặc biệt hướng của MoM2' (Khi biết tọa độ 2 điểm)
        if (x_M0 <= x_M2 && y_M0 >= y_M2){
            var _HTroM0M22 = 180 - _HTroM0M21;
        }else if (x_M0 <= x_M2 && y_M0 <= y_M2) {
                var _HTroM0M22 = 360-_HTroM0M21;
        } else if (x_M0 >= x_M2 && y_M0 <= y_M2) {
            var _HTroM0M22 = -_HTroM0M21;
        } else if (x_M0 >= x_M3 && y_M0 >= y_M2) {
            var _HTroM0M22 = 180 -_HTroM0M21;
        }
        var lamtron_HTroM0M22 = parseFloat(_HTroM0M22); var _HTroM0M2 = Math.round(lamtron_HTroM0M22 * 10)/10;
        //Tính MoM3'
        var x_M0M3 = x_M0-x_M3;
        var y_M0M3 = y_M0-y_M3;
        var _HTroM0M31 = Math.atan(x_M0M3/y_M0M3)*180/Math.PI;
        //Xét trường hợp đặc biệt hướng của MoM3' (Khi biết tọa độ 2 điểm)
        if (x_M0 <= x_M3 && y_M0 >= y_M3){
            var _HTroM0M32 = 180 - _HTroM0M31;
        }else if (x_M0 <= x_M3 && y_M0 <= y_M3) {
                var _HTroM0M32 = 360-_HTroM0M31;
        } else if (x_M0 >= x_M3 && y_M0 <= y_M3) {
            var _HTroM0M32 = -_HTroM0M31;
        } else if (x_M0 >= x_M3 && y_M0 >= y_M3) {
            var _HTroM0M32 = 180 -_HTroM0M31;
        }
        var lamtron_HTroM0M32 = parseFloat(_HTroM0M32); var _HTroM0M3 = Math.round(lamtron_HTroM0M32 * 10)/10;
        //tính HTrom
        var _HTrom1 = (_HTroM0M1 + _HTroM0M2 + _HTroM0M3)/3;
        var lamtron_HTrom1 = parseFloat(_HTrom1); var _HTrom = Math.round(lamtron_HTrom1 * 10)/10;
        //Tính HTrok
        if(180<=_HTrom<360){
            var _HTrok11 = _HTrom - 180;
            if (_HTrok11 < 0){
                var _HTrok1 = _HTrok11 + 360;
            } else if(_HTrok11 >= 0){
                var _HTrok1 = _HTrok11;
            }
        } else if (0<=_HTrom<180) {
            var _HTrok11 = _HTrom + 180;
            if (_HTrok11 > 360){
                var _HTrok1 = _HTrok11 - 360;
            } else if(_HTrok11 <= 360){
                var _HTrok1 = _HTrok11;
            }
        }
        var lamtron_HTrok1 = parseFloat(_HTrok1); var _HTrok = Math.round(lamtron_HTrok1 * 10)/10;
        //dịch tâm đến b và kẻ HTrok
        ctx.translate(x_b,y_b);//dịch đến b
        var x_trunggian= radius*Math.sin(_HTrok1*Math.PI/180);
        var y_trunggian= radius*Math.cos(_HTrok1*Math.PI/180);
        ctx.beginPath();
        ctx.strokeStyle='orange';
        ctx.moveTo (0,0);
        ctx.lineTo (-x_trunggian,y_trunggian);
        ctx.stroke();
        ctx.translate(-x_b,-y_b);
        //Kẻ Htrom trung bình từ M0
        ctx.translate(x_M0,y_M0);//dịch đến M0
        var x_trunggian1= radius*Math.sin(_HTrom1*Math.PI/180);
        var y_trunggian1= radius*Math.cos(_HTrom1*Math.PI/180);
        ctx.beginPath();
        ctx.strokeStyle='red';
        ctx.moveTo (0,0);
        ctx.lineTo (-x_trunggian1,y_trunggian1);
        ctx.stroke();
        ctx.translate(-x_M0,-y_M0);
        //Tính Vro
        var x_M1M2 = x_M1 - x_M2;
        var y_M1M2 = y_M1 - y_M2;
        var x_M2M3 = x_M2 - x_M3;
        var y_M2M3 = y_M2 - y_M3;
        var _Vro11 = (Math.sqrt(Math.pow(x_M0M1,2)+Math.pow(y_M0M1,2))/heso_kc)/(_T1-_T0);
        var _Vro2 = (Math.sqrt(Math.pow(x_M1M2,2)+Math.pow(y_M1M2,2))/heso_kc)/(_T2-_T1);
        var _Vro3 = (Math.sqrt(Math.pow(x_M2M3,2)+Math.pow(y_M2M3,2))/heso_kc)/(_T3-_T2);
        var _Vro1= (_Vro11+_Vro2+_Vro3)/3;
        var lamtron_Vro1 = parseFloat(_Vro1); var _Vro = Math.round(lamtron_Vro1 * 10)/10;
        //Tính Sro
        var _Sro1 = _Vro11*(_T1-_T0)+_Vro2*(_T2-_T1)+_Vro3*(_T3-_T2);
        var lamtron_Sro1 = parseFloat(_Sro1); var _Sro = Math.round(lamtron_Sro1 * 10)/10;

        //Đang dịch tâm đến b
            //Tính điểm a (Dịch về b để tính)
            ctx.translate (x_b,y_b);
            var x_ab = -x_trunggian/heso_kc - 0;
            var y_ab = y_trunggian/heso_kc - 0;
            var x_a1 = Math.sqrt(Math.pow(_Vro1*heso_v,2)/(1+Math.pow(y_ab/x_ab,2)));//lưu ý nhân heso_v
            var x_a2 = -Math.sqrt(Math.pow(_Vro1*heso_v,2)/(1+Math.pow(y_ab/x_ab,2)));
            if (x_a1/x_ab >0){
                if (y_b>=0){
                    var x_a= x_a1;
                } else {
                    var x_a = x_a2;
                }
            } else if (x_a1/x_ab<0){
                if (y_b>=0){
                    var x_a = x_a2;
                } else {
                    var x_a = x_a1;
                }
            }
            var y_a = y_ab/x_ab*x_a;
            ctx.beginPath();
            ctx.strokeStyle='blue';
            ctx.moveTo(-x_b,-y_b);
            ctx.lineTo (x_a,y_a);
            ctx.arc (x_a,y_a, 3, 0, 2*Math.PI);
            ctx.stroke();
            ctx.rotate(-Math.PI);
            ctx.font = 'bold 11pt UTM Avo';
            ctx.fillStyle = 'blue';
            ctx.fillText ('a',-x_a-7,-y_a-7);
            ctx.rotate(Math.PI);
            //Tính HTk (tâm đang ở b nên tọa độ K0(-x_b,-y_b))
            var x_K0a = -x_b-x_a;
            var y_K0a = -y_b-y_a;
            var _HTk1 = Math.atan(x_K0a/y_K0a)*180/Math.PI;
            //Xét trường hợp đặc biệt hướng của MoM3' (Khi biết tọa độ 2 điểm)
            if (-x_b <= x_a && -y_b >= y_a){
                var _HTk2 = 180 - _HTk1;
            }else if (-x_b <= x_a && -y_b <= y_a) {
                    var _HTk2 = 360-_HTk1;
            } else if (-x_b >= x_a && -y_b <= y_a) {
                var _HTk2 = -_HTk1;
            } else if (-x_b >= x_a && -y_b >= y_a) {
                var _HTk2 = 180 -_HTk1;
            }
            if (_HTk2>=0){
                var _HTk3 = _HTk2;
            } else if (_HTk2<0){
                var _HTk3 = _HTk2 + 360;
            }
            var lamtron_HTk3 = parseFloat(_HTk3); var _HTk = Math.round(lamtron_HTk3 * 10)/10;
            //Vẽ HTk (dịch đến a)
            ctx.translate(x_a,y_a);
            var x_trunggian2 = 0.58*radius*Math.sin(_HTk2*Math.PI/180);
            var y_trunggian2 = 0.58*radius*Math.cos(_HTk2*Math.PI/180);
            ctx.beginPath();
            ctx.strokeStyle="black";
            ctx.setLineDash ([2,3]);
            ctx.moveTo (0,0);
            ctx.lineTo (-x_trunggian2,y_trunggian2);
            ctx.stroke();
            ctx.setLineDash ([0,0]);
            ctx.rotate(-Math.PI);
            ctx.font = 'bold 11pt UTM Avo';
            ctx.fillStyle="black"
            ctx.fillText ('HTk',x_trunggian2,-y_trunggian2);
            ctx.rotate(Math.PI);
            ctx.translate(-x_a,-y_a);
            //tính Vk
            var _Vk1 = Math.sqrt(Math.pow(x_K0a,2)+Math.pow(y_K0a,2))/heso_v;
            var lamtron_Vk1 = parseFloat(_Vk1); var _Vk = Math.round(lamtron_Vk1 * 10)/10;
            ctx.translate (-x_b,-y_b); //dịch trở về Ko
        //Hết dịch tâm đến b (dịch lại về Ko)
        
        //ĐIỀN ĐIỂM (do quay thẳng nên phải thêm dấu trừ)
        ctx.rotate(-Math.PI);
        ctx.font = 'bold 11pt UTM Avo';
        //xanh
        ctx.fillStyle = 'red';
        ctx.fillText ('M0',-x_M0-7,-y_M0-7);
        ctx.fillText ('M1’',-x_M1-7,-y_M1-7);
        ctx.fillText ('M2’',-x_M2-7,-y_M2-7);
        ctx.fillText ('M3’',-x_M3-7,-y_M3-7);
        ctx.fillText ('b',-x_b-7,-y_b-7);
        //đỏ
        ctx.fillStyle = 'blue';
        ctx.fillText ('Ko',5, 15);
        ctx.rotate (Math.PI);
        //Hiện thị KQ
        outputText_HTrom=_HTrom;
        outputText_HTrok=_HTrok;
        outputText_Sro=_Sro;
        outputText_Vro=_Vro;
        outputText_HTk=_HTk;
        outputText_Vk=_Vk;
       
       
        document.getElementById("output_text_HTrom").innerHTML = outputText_HTrom;
        document.getElementById("output_text_HTrok").innerHTML = outputText_HTrok;
        document.getElementById("output_text_Sro").innerHTML = outputText_Sro;
        document.getElementById("output_text_Vro").innerHTML = outputText_Vro;
        document.getElementById("output_text_HTk").innerHTML = outputText_HTk;
        document.getElementById("output_text_Vk").innerHTML = outputText_Vk;
    }
    }
