#!/usr/bin/env tsx

/**
 * Events and Tags Example
 * 
 * This example demonstrates how to work with events and tags, including
 * fetching event details, exploring tag relationships, and understanding
 * the hierarchical structure of content organization.
 */

import { GammaClient } from '@codifydoo/gamma-client';

async function main() {
  const client = new GammaClient({
    cache: { ttlMs: 15_000 }, // Cache for 15 seconds
  });

  try {
    // Example 1: List events and explore their details
    console.log('📅 Exploring events...');
    await exploreEvents(client);

    // Example 2: List tags and explore relationships
    console.log('\n🏷️  Exploring tags...');
    await exploreTags(client);

    // Example 3: Find events by tags
    console.log('\n🔍 Finding events by tags...');
    await findEventsByTags(client);

    // Example 4: Explore tag hierarchies
    console.log('\n🌳 Exploring tag hierarchies...');
    await exploreTagHierarchies(client);

  } catch (error) {
    console.error('❌ Error:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

/**
 * Explore events and their details
 */
async function exploreEvents(client: GammaClient) {
  // Get active events
  const events = await client.events.list({ 
    active: true, 
    limit: 5 
  });
  
  console.log(`Found ${events.total} active events (showing ${events.data.length})`);
  
  for (const event of events.data) {
    console.log(`\n📅 ${event.title}`);
    console.log(`   Category: ${event.category}`);
    console.log(`   Status: ${event.status}`);
    console.log(`   Start Date: ${event.startDate}`);
    console.log(`   End Date: ${event.endDate || 'TBD'}`);
    console.log(`   Markets: ${event.markets.length}`);
    console.log(`   Tags: ${event.tags.length}`);
    
    // Get event tags
    if (event.tags.length > 0) {
      console.log(`   Tag Names: ${event.tags.map(tag => tag.name).join(', ')}`);
    }
    
    // Get detailed event information
    const eventDetails = await client.events.getById(event.id);
    if (eventDetails.description) {
      console.log(`   Description: ${eventDetails.description.substring(0, 100)}...`);
    }
  }
}

/**
 * Explore tags and their relationships
 */
async function exploreTags(client: GammaClient) {
  // Get tags
  const tags = await client.tags.list({ 
    limit: 10 
  });
  
  console.log(`Found ${tags.total} tags (showing ${tags.data.length})`);
  
  for (const tag of tags.data) {
    console.log(`\n🏷️  ${tag.name}`);
    console.log(`   Slug: ${tag.slug}`);
    console.log(`   Category: ${tag.category || 'N/A'}`);
    console.log(`   Description: ${tag.description || 'No description'}`);
    
    // Get related tags
    const relatedTags = await client.tags.getRelatedToId(tag.id, { 
      limit: 3 
    });
    
    if (relatedTags.length > 0) {
      console.log(`   Related Tags: ${relatedTags.map(t => t.name).join(', ')}`);
    }
  }
}

/**
 * Find events by specific tags
 */
async function findEventsByTags(client: GammaClient) {
  // First, find some interesting tags
  const tags = await client.tags.list({ 
    category: 'politics',
    limit: 5 
  });
  
  if (tags.data.length === 0) {
    console.log('No politics tags found');
    return;
  }
  
  const politicsTag = tags.data[0];
  console.log(`\n🔍 Finding events tagged with "${politicsTag.name}"...`);
  
  // Find events with this tag
  const events = await client.events.list({ 
    tags: [politicsTag.id],
    limit: 5 
  });
  
  console.log(`Found ${events.total} events tagged with "${politicsTag.name}"`);
  
  for (const event of events.data) {
    console.log(`\n📅 ${event.title}`);
    console.log(`   Category: ${event.category}`);
    console.log(`   Status: ${event.status}`);
    console.log(`   Markets: ${event.markets.length}`);
  }
}

/**
 * Explore tag hierarchies and relationships
 */
async function exploreTagHierarchies(client: GammaClient) {
  // Find a tag with relationships
  const tags = await client.tags.list({ 
    limit: 10 
  });
  
  for (const tag of tags.data) {
    console.log(`\n🏷️  Exploring relationships for "${tag.name}"...`);
    
    // Get tag relationships
    const relationships = await client.tags.getRelationshipsById(tag.id, { 
      limit: 5 
    });
    
    if (relationships.length > 0) {
      console.log(`   Found ${relationships.length} relationships:`);
      
      for (const relationship of relationships) {
        console.log(`   🔗 ${relationship.type}: ${relationship.relatedTag.name} (strength: ${relationship.strength})`);
      }
    } else {
      console.log(`   No relationships found`);
    }
    
    // Get related tags
    const relatedTags = await client.tags.getRelatedToId(tag.id, { 
      limit: 3 
    });
    
    if (relatedTags.length > 0) {
      console.log(`   Related tags: ${relatedTags.map(t => t.name).join(', ')}`);
    }
  }
}

// Run the example
if (require.main === module) {
  main().catch(console.error);
}
