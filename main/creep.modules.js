/*
 * Module code goes here. Use 'module.exports' to export things:
 * module.exports.thing = 'a thing';
 *
 * You can import it from another modules like this:
 * var mod = require('creeps.modules');
 * mod.thing == 'a thing'; // true
 */
var creepModules = {
    findSource : function(creep){
        var sources = creep.room.find(FIND_SOURCES);
        var leastBusySource = null;
        var minWorkers = Infinity;
        
        for(var i = 0; i < sources.length; i++) {
            var workersCount = Object.keys(Memory.sources.busyness[sources[i].id] || {}).length;
            
            if(workersCount < minWorkers) {
                minWorkers = workersCount;
                leastBusySource = sources[i];
            }
        }
	
		creep.memory.source = leastBusySource.id;
		if(!Memory.sources.busyness[leastBusySource.id]) {
			Memory.sources.busyness[leastBusySource.id] = {};
		}
		Memory.sources.busyness[leastBusySource.id][creep.id] = true;
    },

    clearSource : function(creep){
        if (creep.memory.source) {
            if (Memory.sources.busyness[creep.memory.source]) {
                delete Memory.sources.busyness[creep.memory.source][creep.id];
            }
            delete creep.memory.source;
        }
    },
    
    harvest : function(creep){
        var source = Game.getObjectById(creep.memory.source);
        if(source) {
            if(creep.harvest(source) == ERR_NOT_IN_RANGE) {
                creep.moveTo(source, {visualizePathStyle: {stroke: '#ffaa00'}});
            }
        } else {
            delete creep.memory.source;
        }
    }
    
}
module.exports = creepModules