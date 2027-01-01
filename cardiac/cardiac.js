$(document).ready(function() {

//FOOTER

var year=new Date().getFullYear();

$('footer').append(`<p>&copy; ` + year + ` Oren Fix. All rights reserved.</p><a href="https://orenfixmd.com" target="_blank">OrenFixMD.com</a>`);

function cardiac() {
	var age = $("input[name='age']:checked").val();
	var cad = $("input[name='cad']:checked").val();
	var diabetes = $("input[name='diabetes']:checked").val();
	var masld = $("input[name='masld']:checked").val();
	var htn = $("input[name='htn']:checked").val();
	var lipid = $("input[name='lipid']:checked").val();
	var family = $("input[name='family']:checked").val();
	var tobacco = $("input[name='tobacco']:checked").val();
	var ccta = $("input[name='ccta']:checked").val();
	var cad_risk;
	var recommendation;

	if (htn=='yes') { htn=1; } else { htn=0; }
	if (lipid=='yes') { lipid=1; } else { lipid=0; }
	if (family=='yes') { family=1; } else { family=0; }
	if (tobacco=='yes') { tobacco=1; } else { tobacco=0; }

	cad_risk=htn+lipid+family+tobacco;

	if (cad=='yes') {
		recommendation="Cardiology consultation";
	} else if (age=='yes' && masld=='no' && diabetes=='no' && cad_risk<2) {
		recommendation="No further testing";
	} else if ((age=='yes' && (masld=='yes' || diabetes=='yes' || cad_risk>=2)) || (age=='no' && masld=='no' && diabetes=='no' && cad_risk<3)) {
		if (ccta=='yes') { recommendation="Cardiac CTA"; }
		if (ccta=='no') { recommendation="PET/SPECT Myocardial Perfusion <br><small>Alternative: Exercise/dobutatmine stress echo</small>"; }
	} else {
		if (ccta=='yes') { recommendation="Cardiac CTA"; }
		if (ccta=='no') { recommendation="Left heart catheterization"; }
	}

	$('#outputCardiac').html(`<p><b>Recommendation:</b> ` + recommendation + `</p>
		<p><br><small>All patients should undergo ECG and echocardiogram (with or without bubble study)</small></p>`);
};

cardiac();

$('input[type="radio"]').on("change", function() {
	cardiac();
});

});