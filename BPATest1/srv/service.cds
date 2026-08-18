
service Main  {
        function CallBPA @(restrict: [{grant: 'READ',to   : 'jobscheduler'}]) () returns String;
        function getDataFromBPAFlowId() returns String;

        function testCallJob() returns String;
}