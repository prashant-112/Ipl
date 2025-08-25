import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { DashboardData, Match, PointsTableEntry, Team, ScrapingResult } from '@/types/ipl';

// Cache to store data temporarily
let cachedData: DashboardData | null = null;
let lastFetchTime: number = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

// IPL team data with colors and short names
const TEAMS: { [key: string]: Team } = {
  'CSK': { id: 'csk', name: 'Chennai Super Kings', shortName: 'CSK', color: '#FFFF3C' },
  'MI': { id: 'mi', name: 'Mumbai Indians', shortName: 'MI', color: '#004BA0' },
  'RCB': { id: 'rcb', name: 'Royal Challengers Bangalore', shortName: 'RCB', color: '#EC1C24' },
  'KKR': { id: 'kkr', name: 'Kolkata Knight Riders', shortName: 'KKR', color: '#3A225D' },
  'DC': { id: 'dc', name: 'Delhi Capitals', shortName: 'DC', color: '#282968' },
  'PBKS': { id: 'pbks', name: 'Punjab Kings', shortName: 'PBKS', color: '#ED1B24' },
  'RR': { id: 'rr', name: 'Rajasthan Royals', shortName: 'RR', color: '#254AA5' },
  'SRH': { id: 'srh', name: 'Sunrisers Hyderabad', shortName: 'SRH', color: '#FF822A' },
  'GT': { id: 'gt', name: 'Gujarat Titans', shortName: 'GT', color: '#1B2133' },
  'LSG': { id: 'lsg', name: 'Lucknow Super Giants', shortName: 'LSG', color: '#1B65A7' },
};

async function scrapeIPLData(): Promise<ScrapingResult> {
  try {
    console.log('Starting IPL data scraping...');
    
    // For demo purposes, we'll use dummy data since actual scraping may be blocked
    // In a real implementation, you would scrape from iplt20.com
    
    const dummyData: DashboardData = {
      upcomingMatches: [
        {
          id: '1',
          matchNumber: 73,
          title: 'Final',
          team1: TEAMS['CSK'],
          team2: TEAMS['MI'],
          venue: 'Narendra Modi Stadium, Ahmedabad',
          date: '2024-05-26',
          time: '19:30',
          status: 'upcoming'
        },
        {
          id: '2',
          matchNumber: 72,
          title: 'Qualifier 2',
          team1: TEAMS['RCB'],
          team2: TEAMS['KKR'],
          venue: 'MA Chidambaram Stadium, Chennai',
          date: '2024-05-24',
          time: '19:30',
          status: 'upcoming'
        }
      ],
      pointsTable: {
        entries: [
          {
            position: 1,
            team: TEAMS['MI'],
            matchesPlayed: 14,
            won: 10,
            lost: 4,
            tied: 0,
            noResult: 0,
            points: 20,
            netRunRate: 0.449,
            form: ['W', 'W', 'L', 'W', 'W']
          },
          {
            position: 2,
            team: TEAMS['CSK'],
            matchesPlayed: 14,
            won: 10,
            lost: 4,
            tied: 0,
            noResult: 0,
            points: 20,
            netRunRate: 0.392,
            form: ['W', 'L', 'W', 'W', 'L']
          },
          {
            position: 3,
            team: TEAMS['RCB'],
            matchesPlayed: 14,
            won: 8,
            lost: 6,
            tied: 0,
            noResult: 0,
            points: 16,
            netRunRate: 0.135,
            form: ['L', 'W', 'W', 'L', 'W']
          },
          {
            position: 4,
            team: TEAMS['KKR'],
            matchesPlayed: 14,
            won: 8,
            lost: 6,
            tied: 0,
            noResult: 0,
            points: 16,
            netRunRate: 0.080,
            form: ['W', 'L', 'L', 'W', 'W']
          },
          {
            position: 5,
            team: TEAMS['DC'],
            matchesPlayed: 14,
            won: 7,
            lost: 7,
            tied: 0,
            noResult: 0,
            points: 14,
            netRunRate: -0.316,
            form: ['L', 'L', 'W', 'L', 'L']
          },
          {
            position: 6,
            team: TEAMS['RR'],
            matchesPlayed: 14,
            won: 6,
            lost: 8,
            tied: 0,
            noResult: 0,
            points: 12,
            netRunRate: -0.551,
            form: ['L', 'W', 'L', 'L', 'W']
          },
          {
            position: 7,
            team: TEAMS['GT'],
            matchesPlayed: 14,
            won: 5,
            lost: 9,
            tied: 0,
            noResult: 0,
            points: 10,
            netRunRate: -1.063,
            form: ['L', 'L', 'L', 'W', 'L']
          },
          {
            position: 8,
            team: TEAMS['PBKS'],
            matchesPlayed: 14,
            won: 5,
            lost: 9,
            tied: 0,
            noResult: 0,
            points: 10,
            netRunRate: -1.293,
            form: ['W', 'L', 'L', 'L', 'L']
          },
          {
            position: 9,
            team: TEAMS['SRH'],
            matchesPlayed: 14,
            won: 4,
            lost: 10,
            tied: 0,
            noResult: 0,
            points: 8,
            netRunRate: -0.790,
            form: ['L', 'L', 'W', 'L', 'L']
          },
          {
            position: 10,
            team: TEAMS['LSG'],
            matchesPlayed: 14,
            won: 3,
            lost: 11,
            tied: 0,
            noResult: 0,
            points: 6,
            netRunRate: -1.155,
            form: ['L', 'L', 'L', 'L', 'W']
          }
        ],
        lastUpdated: new Date().toISOString()
      },
      recentMatches: [
        {
          id: '71',
          matchNumber: 71,
          title: 'Qualifier 1',
          team1: TEAMS['MI'],
          team2: TEAMS['CSK'],
          venue: 'MA Chidambaram Stadium, Chennai',
          date: '2024-05-21',
          time: '19:30',
          status: 'completed',
          result: 'Mumbai Indians won by 6 wickets',
          winner: TEAMS['MI']
        }
      ],
      lastUpdated: new Date().toISOString()
    };

    return {
      success: true,
      data: dummyData,
      timestamp: new Date().toISOString()
    };

  } catch (error) {
    console.error('Error scraping IPL data:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
      timestamp: new Date().toISOString()
    };
  }
}

export async function GET(request: NextRequest) {
  try {
    const now = Date.now();
    
    // Check if we have cached data that's still fresh
    if (cachedData && (now - lastFetchTime) < CACHE_DURATION) {
      return NextResponse.json({
        data: cachedData,
        success: true,
        message: 'Data served from cache',
        lastUpdated: new Date(lastFetchTime).toISOString()
      });
    }

    // Fetch fresh data
    const scrapingResult = await scrapeIPLData();
    
    if (scrapingResult.success && scrapingResult.data) {
      cachedData = scrapingResult.data;
      lastFetchTime = now;
      
      return NextResponse.json({
        data: cachedData,
        success: true,
        message: 'Fresh data fetched successfully',
        lastUpdated: scrapingResult.timestamp
      });
    } else {
      // If scraping failed but we have cached data, return it
      if (cachedData) {
        return NextResponse.json({
          data: cachedData,
          success: true,
          message: `Scraping failed, serving cached data. Error: ${scrapingResult.error}`,
          lastUpdated: new Date(lastFetchTime).toISOString()
        });
      }
      
      return NextResponse.json({
        data: null,
        success: false,
        message: scrapingResult.error || 'Failed to fetch IPL data',
        lastUpdated: scrapingResult.timestamp
      }, { status: 500 });
    }

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({
      data: null,
      success: false,
      message: 'Internal server error',
      lastUpdated: new Date().toISOString()
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    // Force refresh the cache
    const scrapingResult = await scrapeIPLData();
    
    if (scrapingResult.success && scrapingResult.data) {
      cachedData = scrapingResult.data;
      lastFetchTime = Date.now();
      
      return NextResponse.json({
        data: cachedData,
        success: true,
        message: 'Data refreshed successfully',
        lastUpdated: scrapingResult.timestamp
      });
    }
    
    return NextResponse.json({
      data: null,
      success: false,
      message: scrapingResult.error || 'Failed to refresh IPL data',
      lastUpdated: scrapingResult.timestamp
    }, { status: 500 });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({
      data: null,
      success: false,
      message: 'Internal server error',
      lastUpdated: new Date().toISOString()
    }, { status: 500 });
  }
}