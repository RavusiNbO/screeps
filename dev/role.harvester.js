creepModules = require("creep.modules")

var roleHarvester = {

    /** @param {Creep} creep **/
    run: function(creep) {
	    if(!creep.memory.transfer) {
            if (!creep.memory.source)
            {
                creepModules.findSource(creep);
                creepModules.harvest(creep);
            }
            else{
                creepModules.harvest(creep);
            }
            if (creep.store.getUsedCapacity() == creep.store.getCapacity())
            {
                creep.memory.transfer = true;
                creepModules.clearSource(creep);
            }
        }
        else {
            var targets = creep.room.find(FIND_STRUCTURES, {
                    filter: (structure) => {
                        return (structure.structureType == STRUCTURE_EXTENSION ||
                                structure.structureType == STRUCTURE_SPAWN ||
                                structure.structureType == STRUCTURE_TOWER) && 
                                structure.store.getFreeCapacity(RESOURCE_ENERGY) > 0;
                    }
            });
            if(targets.length > 0) {
                if(creep.transfer(targets[0], RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
                    creep.moveTo(targets[0], {visualizePathStyle: {stroke: '#ffffff'}});
                }
            }
            if (creep.store.getFreeCapacity() == creep.store.getCapacity()) creep.memory.transfer = false;
        }
	}
};

module.exports = roleHarvester;