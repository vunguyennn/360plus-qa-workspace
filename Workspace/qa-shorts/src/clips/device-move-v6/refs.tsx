import {origin,project,subsite} from './ui';
type Callout=[number,number,string,string,string,boolean?];
export const notes:Callout[][]=[
 [],
 [[0,1,'globe','Manage','Open Devices'],[1,1,'device','Kelly’s phone',origin],[2,2,'more','Row menu','Move Device']],
 [[0,1,'device','Without archive','Same active record'],[1,5,'file','With archive','Archived at source'],[2,4,'check','Destination','New active record',true]],
 [[0,1,'device','Kelly’s phone','Keep the same record'],[1,1,'arrow','First option','Without archiving'],[1,8,'check','Next','Choose the location',true]],
 [[0,1,'globe','Workspace','Demo Workspace'],[1,1,'project','New project',project],[2,2,'device','Device Name','Kelly’s Smartphone']],
 [[0,2,'search','Find Kelly','Manage → Devices'],[1,1,'device','Same row','Kelly’s Smartphone'],[1,5,'check',project,'Subsite/Project',true]],
 [[0,1,'project',project,'Open Devices'],[1,0,'device','Kelly’s phone','Kelly’s Smartphone'],[1,4,'check','Active','Same record',true]],
 [[0,2,'globe','Manage','Open Devices'],[0,7,'device','Bob’s phone',origin],[1,2,'more','Row menu','Move Device']],
 [[0,1,'pencil','Type Archive','Capital A'],[1,2,'check','Next enabled','Continue to Access',true]],
 [[0,1,'project','New subsite',subsite],[1,2,'device','Device Name','Bob’s Smartphone'],[2,0,'watch','Archiving','Wait for completion']],
 [[0,2,'search','Find Bob','Manage → Devices'],[1,2,'device','Active record','Bob’s Smartphone'],[2,7,'check',subsite,'Subsite/Project',true]],
 [[0,1,'project',subsite,'Open Devices'],[1,3,'device','New record','Bob’s Smartphone'],[1,9,'check','Active','At the destination',true]],
 [[0,5,'project',origin,'Original project'],[2,4,'file','Archived','Original record'],[2,10,'check','Active',subsite,true]],
 [[2,3,'file','With archive','Keep a copy here'],[3,3,'watch','Check uploads','All device records'],[4,2,'pencil','Archive Name','Use it to search later']]
];
