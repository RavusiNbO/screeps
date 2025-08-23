var setMemory = {

    garbageCollect : function(){
        for(var name in Memory.creeps) {
            if(!Game.creeps[name]) {
                if(Memory.sources && Memory.sources.busyness) {
                    for(var sourceId in Memory.sources.busyness) {
                        if(Memory.sources.busyness[sourceId][name]) {
                            delete Memory.sources.busyness[sourceId][name];
                        }
                    }
                }
                
                delete Memory.creeps[name];
                console.log('Clearing non-existing creep memory:', name);
            }
        }
        for(var sourceId in Memory.sources.busyness) {
            if(!Game.getObjectById(sourceId)) {
                delete Memory.sources.busyness[sourceId];
            }
        }
    },

    setRationalHarvest: function(){
        if(!Memory.sources) {
            Memory.sources = {busyness: {}};
        }
        
        var sources = Game.spawns["Base"].room.find(FIND_SOURCES);
        for(var i = 0; i < sources.length; i++) {
            var sourceId = sources[i].id;
            if(!Memory.sources.busyness[sourceId]) {
                Memory.sources.busyness[sourceId] = {};
            }
        }
        
    }

}

module.exports = setMemory;