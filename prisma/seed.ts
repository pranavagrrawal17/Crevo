import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const passwordHash = await bcrypt.hash('password123', 12)

  // 1. Create Business User
  const businessUser = await prisma.user.upsert({
    where: { email: 'brand@crevo.com' },
    update: {},
    create: {
      email: 'brand@crevo.com',
      name: 'Rohan Sharma',
      passwordHash,
      role: 'BUSINESS',
      city: 'Mumbai',
      businessProfile: {
        create: {
          businessName: 'The Mumbai Cafe',
          industry: 'Hospitality & Hotels',
          city: 'Mumbai',
          description: 'A premium lifestyle cafe in the heart of Mumbai.',
        }
      }
    }
  })

  // 2. Create Creator Users
  const creator1 = await prisma.user.upsert({
    where: { email: 'aarav@crevo.com' },
    update: {},
    create: {
      email: 'aarav@crevo.com',
      name: 'Aarav Travels',
      passwordHash,
      role: 'CREATOR',
      city: 'Delhi',
      creatorProfile: {
        create: {
          username: 'aarav_vlogs',
          displayName: 'Aarav Vlogs',
          city: 'Delhi',
          niches: ['TRAVEL', 'FOOD'],
          trendingScore: 88,
          socialAccounts: {
            create: [
              {
                platform: 'INSTAGRAM',
                handle: 'aarav_vlogs',
                followerCount: BigInt(245000),
                engagementRate: 5.2,
                isConnected: true
              }
            ]
          }
        }
      }
    }
  })

  const creator2 = await prisma.user.upsert({
    where: { email: 'priya@crevo.com' },
    update: {},
    create: {
      email: 'priya@crevo.com',
      name: 'Priya Kapoor',
      passwordHash,
      role: 'CREATOR',
      city: 'Bangalore',
      creatorProfile: {
        create: {
          username: 'priya_fits',
          displayName: 'Priya Fitness',
          city: 'Bangalore',
          niches: ['FITNESS', 'LIFESTYLE'],
          trendingScore: 92,
          socialAccounts: {
            create: [
              {
                platform: 'INSTAGRAM',
                handle: 'priya_fits',
                followerCount: BigInt(120000),
                engagementRate: 4.8,
                isConnected: true
              }
            ]
          }
        }
      }
    }
  })

  // 3. Create Manager User
  const managerUser = await prisma.user.upsert({
    where: { email: 'manager@crevo.com' },
    update: {},
    create: {
      email: 'manager@crevo.com',
      name: 'Pooja Management',
      passwordHash,
      role: 'MANAGER',
      city: 'Delhi',
      managerProfile: {
        create: {
          agencyName: 'Nexus Media',
          yearsExperience: '5+',
          city: 'Delhi',
        }
      }
    }
  })

  // 4. Create Travel Plans
  const creatorProfile1 = await prisma.creatorProfile.findUnique({ where: { userId: creator1.id } })
  const creatorProfile2 = await prisma.creatorProfile.findUnique({ where: { userId: creator2.id } })

  if (creatorProfile1) {
    await prisma.travelPlan.create({
      data: {
        creatorProfileId: creatorProfile1.id,
        destination: 'Goa',
        destinationCity: 'Goa',
        startDate: new Date('2024-04-15'),
        endDate: new Date('2024-04-20'),
        collabType: 'PAID_AND_BARTER',
        lookingFor: ['Hotels', 'Cafes'],
        contentPlanned: ['INSTAGRAM_REEL', 'INSTAGRAM_STORY'],
        status: 'ACTIVE',
        expiresAt: new Date('2024-04-15'),
      }
    })
  }

  if (creatorProfile2) {
    await prisma.travelPlan.create({
      data: {
        creatorProfileId: creatorProfile2.id,
        destination: 'Manali',
        destinationCity: 'Manali',
        startDate: new Date('2024-05-10'),
        endDate: new Date('2024-05-15'),
        collabType: 'PAID',
        lookingFor: ['Resorts'],
        contentPlanned: ['YOUTUBE_VIDEO'],
        status: 'ACTIVE',
        expiresAt: new Date('2024-05-10'),
      }
    })
  }

  console.log('Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
