var roleHarvester = require('role.harvester');
var roleUpgrader = require('role.upgrader');
var roleBuilder = require('role.builder');
var setMemory = require('set.memory')

module.exports.loop = function () {

    // var tower = Game.getObjectById('bf481cb5549fc4af67423354');
    // if(tower) {
    //     var closestDamagedStructure = tower.pos.findClosestByRange(FIND_STRUCTURES, {
    //         filter: (structure) => structure.hits < structure.hitsMax
    //     });
    //     if(closestDamagedStructure) {
    //         tower.repair(closestDamagedStructure);
    //     }

    //     var closestHostile = tower.pos.findClosestByRange(FIND_HOSTILE_CREEPS);
    //     if(closestHostile) {
    //         tower.attack(closestHostile);
    //     }
    // }
    
    //if (!Memory.sources.busyness) {Memory.sources = {"busyness" : ""}};
    setMemory.garbageCollect();
    setMemory.setRationalHarvest();

    var harvesters = _.filter(Game.creeps, (creep) => creep.memory.role == 'harvester');
    var upgraders = _.filter(Game.creeps, (creep) => creep.memory.role == 'upgrader');
    var builders = _.filter(Game.creeps, (creep) => creep.memory.role == 'builder');
    console.log('Harvesters: ' + harvesters.length);
    console.log('Upgraders: ' + upgraders.length);
    console.log('builders: ' + builders.length);

    if(harvesters.length < 4) {
        var newName = "Harvester" + Game.time
        Game.spawns['Base'].spawnCreep([WORK,WORK,CARRY,MOVE], newName, {memory: {role: 'harvester'}});
    }
    else if (upgraders.length < 3)
    {
        var newName = "Upgrader" + Game.time
        Game.spawns['Base'].spawnCreep([WORK,WORK,CARRY,MOVE], newName, {memory: {role: 'upgrader'}});
        var sources = Game.spawns["Base"].room.find(FIND_SOURCES);
        if (sources[0]) Memory.sources.busyness[Game.getObjectById(sources[0])][Game.creeps[Game.spawns['Base'].spawning.name].id] = true;    
    }
    else if (builders.length < 2 || Game.spawns["Base"].room.find(FIND_CONSTRUCTION_SITES).length > 10)
    {
        var newName = "Builder" + Game.time
        Game.spawns['Base'].spawnCreep([WORK,WORK,CARRY,MOVE], newName, {memory: {role: 'builder'}})
    }

    if(Game.spawns['Base'].spawning) { 
        var spawningCreep = Game.creeps[Game.spawns['Base'].spawning.name];
        console.log(`Spawning new ${spawningCreep.memory.role}: ` + Game.spawns['Base'].spawning.name);
        Game.spawns['Base'].room.visual.text(
            '🛠️' + spawningCreep.memory.role,
            Game.spawns['Base'].pos.x + 1, 
            Game.spawns['Base'].pos.y, 
            {align: 'left', opacity: 0.8});
    }

    for(var name in Game.creeps) {
        var creep = Game.creeps[name];
        if(creep.memory.role == 'harvester') {
            roleHarvester.run(creep);
        }
        if(creep.memory.role == 'upgrader') {
            roleUpgrader.run(creep);
        }
        if(creep.memory.role == 'builder') {
            roleBuilder.run(creep);
        }
    }
}