"use strict";
var Appstatus;
(function (Appstatus) {
    Appstatus["ACTIVATE"] = "ACT";
    Appstatus["INACTIVATE"] = "INACT";
    Appstatus["ONHOLD"] = "HLD";
    Appstatus["ONSTOP"] = "STOP";
})(Appstatus || (Appstatus = {}));
console.log(Appstatus.ONSTOP);
